// -----------------------------------------------------------------------------
// LOCAL TRIAL SERVER — not deployed, just for clicking through on your machine.
//   node dev-server.mjs   ->   http://localhost:3000
//
// Serves the static site AND the /api routes with your .env Razorpay test keys.
// Pricing uses the REAL lib/pricing.js. Entitlements are kept in memory here
// (so pay -> unlock works without Upstash); production uses the Redis-backed
// api/entitlements.js + api/verify-payment.js instead. Delete this file anytime.
//
// Country for pricing: set TRIAL_COUNTRY (default IN). e.g. TRIAL_COUNTRY=GB node dev-server.mjs
// -----------------------------------------------------------------------------
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { dirname, join, normalize, extname } from 'node:path';
import { priceFor, validateSimSelection, TIER_COUNT, catalog, applyCoupon } from './lib/pricing.js';

const ROOT = dirname(fileURLToPath(import.meta.url));
const PORT = 3000;
const COUNTRY = process.env.TRIAL_COUNTRY || 'IN';

// Minimal .env loader (KEY=VALUE lines).
if (existsSync(join(ROOT, '.env'))) {
  for (const line of readFileSync(join(ROOT, '.env'), 'utf8').split('\n')) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
}
const KEY_ID = process.env.RAZORPAY_KEY_ID;
const KEY_SECRET = process.env.RAZORPAY_KEY_SECRET;
const authHeader = () => 'Basic ' + Buffer.from(`${KEY_ID}:${KEY_SECRET}`).toString('base64');

// Entitlements: uid -> { report, all, sims:Set }. Persisted to a local file so
// they survive a server restart (production uses Redis instead).
const ENT_FILE = join(ROOT, '.ent-dev.json');
const ents = new Map();
function loadEnts() {
  try {
    if (!existsSync(ENT_FILE)) return;
    const o = JSON.parse(readFileSync(ENT_FILE, 'utf8'));
    for (const [uid, e] of Object.entries(o)) {
      ents.set(uid, { report: !!e.report, all: !!e.all, sims: new Set(e.sims || []) });
    }
  } catch (err) { console.warn('[dev] could not load entitlements', err.message); }
}
function saveEnts() {
  try {
    const o = {};
    for (const [uid, e] of ents) o[uid] = { report: e.report, all: e.all, sims: [...e.sims] };
    writeFileSync(ENT_FILE, JSON.stringify(o));
  } catch (err) { console.warn('[dev] could not save entitlements', err.message); }
}
loadEnts();
const entOf = (uid) => ents.get(uid) || { report: false, all: false, sims: new Set() };

const MIME = {
  '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript',
  '.css': 'text/css', '.json': 'application/json', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.ico': 'image/x-icon',
};

function send(res, status, body, type = 'application/json') {
  res.writeHead(status, { 'Content-Type': type, 'Cache-Control': 'no-store' });
  res.end(typeof body === 'string' || Buffer.isBuffer(body) ? body : JSON.stringify(body));
}
function readBody(req) {
  return new Promise((resolve) => {
    let d = '';
    req.on('data', (c) => (d += c));
    req.on('end', () => { try { resolve(JSON.parse(d || '{}')); } catch { resolve({}); } });
  });
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);
  const path = url.pathname;

  try {
    // ---- API ----
    if (path === '/api/pricing') {
      const cc = url.searchParams.get('cc') || COUNTRY;
      return send(res, 200, catalog(cc));
    }

    if (path === '/api/coupon') {
      const base = priceFor(url.searchParams.get('productId'), url.searchParams.get('cc') || COUNTRY);
      if (!base) return send(res, 400, { error: 'unknown_product' });
      const r = applyCoupon(base, url.searchParams.get('code'));
      if (!r.coupon || r.coupon.valid === false) return send(res, 200, { valid: false });
      return send(res, 200, {
        valid: true, code: r.coupon.code, label: r.coupon.label,
        originalDisplay: r.originalDisplay || base.display, display: r.display,
      });
    }

    if (path === '/api/create-order' && req.method === 'POST') {
      const body = await readBody(req);
      const cc = body.cc || COUNTRY;
      const price = priceFor(body.productId, cc);
      if (!price) return send(res, 400, { error: 'unknown_product' });
      let simNote = '';
      if (TIER_COUNT[body.productId] != null) {
        const sel = validateSimSelection(body.productId, body.simIds);
        if (!sel.ok) return send(res, 400, { error: sel.error });
        simNote = sel.ids === 'all' ? 'all' : sel.ids.join(',');
      }
      const finalPrice = applyCoupon(price, body.coupon);
      const couponCode = finalPrice.coupon && finalPrice.coupon.valid ? finalPrice.coupon.code : '';
      const uid = (body.uid || 'anon').toString().slice(0, 40);
      const rp = await fetch('https://api.razorpay.com/v1/orders', {
        method: 'POST',
        headers: { Authorization: authHeader(), 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: finalPrice.amountMinor, currency: finalPrice.currency,
          receipt: `cs_${body.productId}_${Date.now()}`.slice(0, 40),
          notes: { productId: body.productId, uid, sims: simNote, coupon: couponCode },
        }),
      });
      if (!rp.ok) return send(res, 500, { error: 'razorpay_order_failed', detail: await rp.text() });
      const order = await rp.json();
      return send(res, 200, {
        order_id: order.id, amount: order.amount, currency: order.currency,
        key_id: KEY_ID, productId: body.productId, label: finalPrice.label,
        display: finalPrice.display, symbol: finalPrice.symbol, usd: finalPrice.usd,
        coupon: couponCode || null,
      });
    }

    if (path === '/api/verify-payment' && req.method === 'POST') {
      const body = await readBody(req);
      const { razorpay_order_id: oid, razorpay_payment_id: pid, razorpay_signature: sig } = body;
      if (!oid || !pid || !sig) return send(res, 400, { verified: false, error: 'missing_fields' });
      const expected = crypto.createHmac('sha256', KEY_SECRET).update(`${oid}|${pid}`).digest('hex');
      const a = Buffer.from(expected), b = Buffer.from(String(sig));
      if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
        return send(res, 400, { verified: false, error: 'signature_mismatch' });
      }
      // Grant from the order's notes (in memory).
      const r = await fetch(`https://api.razorpay.com/v1/orders/${oid}`, { headers: { Authorization: authHeader() } });
      const order = r.ok ? await r.json() : {};
      // Capture the payment so it actually completes (Standard Checkout only authorizes).
      if (order.amount && order.currency) {
        const cap = await fetch(`https://api.razorpay.com/v1/payments/${pid}/capture`, {
          method: 'POST', headers: { Authorization: authHeader(), 'Content-Type': 'application/json' },
          body: JSON.stringify({ amount: order.amount, currency: order.currency }),
        });
        if (!cap.ok) { const t = await cap.text().catch(() => ''); if (!/already.*captured/i.test(t)) console.warn('[dev verify] capture', cap.status, t); }
      }
      const n = order.notes || {};
      const uid = (n.uid || 'anon').toString();
      if (uid !== 'anon') {
        const e = entOf(uid);
        if (n.productId === 'report') e.report = true;
        else if (n.sims === 'all') e.all = true;
        else if (n.sims) String(n.sims).split(',').filter(Boolean).forEach((id) => e.sims.add(id));
        ents.set(uid, e);
        saveEnts();
      }
      return send(res, 200, { verified: true });
    }

    if (path === '/api/entitlements') {
      const uid = url.searchParams.get('uid') || '';
      const e = entOf(uid);
      return send(res, 200, { report: e.report, allSims: e.all, sims: [...e.sims] });
    }

    if (path === '/api/views') return send(res, 200, { count: null, events: {} }); // stub analytics

    // ---- Static files ----
    let rel = path === '/' ? 'index.html' : decodeURIComponent(path).replace(/^\/+/, '');
    const file = normalize(join(ROOT, rel));
    if (!file.startsWith(ROOT)) return send(res, 403, 'forbidden', 'text/plain');
    const buf = await readFile(file);
    return send(res, 200, buf, MIME[extname(file)] || 'application/octet-stream');
  } catch (err) {
    if (err && err.code === 'ENOENT') return send(res, 404, 'not found', 'text/plain');
    console.error(err);
    return send(res, 500, { error: 'server_error' });
  }
});

server.listen(PORT, () => {
  if (!KEY_ID || !KEY_SECRET) console.warn('! No Razorpay keys found in .env — checkout will fail.');
  console.log(`\n  Trial running:  http://localhost:${PORT}   (prices shown for country: ${COUNTRY})\n`);
});
