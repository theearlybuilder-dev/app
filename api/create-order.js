import { priceFor, priceForOrder, validateSimSelection, TIER_COUNT, applyCoupon } from '../lib/pricing.js';

// Creates a Razorpay order. The client sends a productId (+ which sims for a sim
// tier) and we compute the price server-side from the visitor's country, so the
// amount can never be tampered with in the browser.
export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'method_not_allowed' });
  }

  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!keyId || !keySecret) {
    return res.status(500).json({ error: 'razorpay_not_configured' });
  }

  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch { body = {}; } }
  body = body || {};

  const country = (req.headers['x-vercel-ip-country'] || '').toString() || 'US';
  // Optional Compass-report add-on — only valid alongside a sim tier. Bundling
  // it here means the buyer pays ONCE and both get granted on verify.
  const includeReport = body.includeReport === true && TIER_COUNT[body.productId] != null;
  const price = priceForOrder(body.productId, country, includeReport);
  if (!price) return res.status(400).json({ error: 'unknown_product' });
  if (price.amountMinor < 100) return res.status(400).json({ error: 'amount_below_minimum' });

  // For a sim tier, lock the exact sims being bought into the order so the
  // verify step grants precisely those — the browser can't later claim it paid
  // for different ones.
  let simNote = '';
  if (TIER_COUNT[body.productId] != null) {
    const sel = validateSimSelection(body.productId, body.simIds);
    if (!sel.ok) return res.status(400).json({ error: sel.error });
    simNote = sel.ids === 'all' ? 'all' : sel.ids.join(',');
  }

  // Re-apply the coupon server-side (the browser's preview is never trusted for
  // the charged amount).
  const finalPrice = applyCoupon(price, body.coupon);
  const couponCode = finalPrice.coupon && finalPrice.coupon.valid ? finalPrice.coupon.code : '';

  const uid = typeof body.uid === 'string' ? body.uid.slice(0, 40) : 'anon';
  const receipt = `cs_${body.productId}_${Date.now()}`.slice(0, 40);
  const auth = Buffer.from(`${keyId}:${keySecret}`).toString('base64');

  try {
    const rp = await fetch('https://api.razorpay.com/v1/orders', {
      method: 'POST',
      headers: { Authorization: `Basic ${auth}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        amount: finalPrice.amountMinor,
        currency: finalPrice.currency,
        receipt,
        notes: { productId: body.productId, uid, sims: simNote, coupon: couponCode, addReport: includeReport ? '1' : '' },
      }),
    });

    if (rp.status === 401) return res.status(401).json({ error: 'razorpay_auth_failed' });
    if (!rp.ok) {
      const detail = await rp.text().catch(() => '');
      console.error('[create-order] razorpay error', rp.status, detail);
      return res.status(500).json({ error: 'razorpay_order_failed' });
    }

    const order = await rp.json();
    return res.status(200).json({
      order_id: order.id,
      amount: order.amount,
      currency: order.currency,
      key_id: keyId,
      productId: body.productId,
      label: finalPrice.label,
      display: finalPrice.display,
      symbol: finalPrice.symbol,
      usd: finalPrice.usd,
      coupon: couponCode || null,
    });
  } catch (err) {
    console.error('[create-order]', err);
    return res.status(500).json({ error: 'server_error' });
  }
}
