import crypto from 'crypto';
import { Redis } from '@upstash/redis';

const redis = Redis.fromEnv();

// Confirms a payment is genuine (signature check), then grants the purchase
// SERVER-SIDE from the order's own notes — never from anything the browser
// claims. The signed string for Standard Checkout is `order_id|payment_id`,
// HMAC-SHA256 with the key secret.
export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'method_not_allowed' });
  }

  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!keySecret) return res.status(500).json({ error: 'razorpay_not_configured' });

  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch { body = {}; } }
  body = body || {};

  const orderId = body.razorpay_order_id;
  const paymentId = body.razorpay_payment_id;
  const signature = body.razorpay_signature;
  if (!orderId || !paymentId || !signature) {
    return res.status(400).json({ verified: false, error: 'missing_fields' });
  }

  const expected = crypto.createHmac('sha256', keySecret)
    .update(`${orderId}|${paymentId}`).digest('hex');
  const a = Buffer.from(expected, 'utf8');
  const b = Buffer.from(String(signature), 'utf8');
  const ok = a.length === b.length && crypto.timingSafeEqual(a, b);
  if (!ok) return res.status(400).json({ verified: false, error: 'signature_mismatch' });

  // Payment is proven. Read what was actually bought from the ORDER itself
  // (not the request body) and grant it. Every grant below is idempotent
  // (set '1' / sadd the same ids), so re-verifying the same order is safe and
  // never leaves a user un-granted — which is why there's no skip-guard.
  try {
    const auth = Buffer.from(`${keyId}:${keySecret}`).toString('base64');
    const r = await fetch(`https://api.razorpay.com/v1/orders/${orderId}`, {
      headers: { Authorization: `Basic ${auth}` },
    });
    const order = r.ok ? await r.json() : {};

    // Capture (actually collect) the payment. Standard Checkout only AUTHORIZES;
    // without this the money is never taken and Razorpay never marks the payment
    // "completed". Safe to call even if auto-capture already took it — we ignore
    // an "already captured" response.
    if (order.amount && order.currency) {
      const cap = await fetch(`https://api.razorpay.com/v1/payments/${paymentId}/capture`, {
        method: 'POST',
        headers: { Authorization: `Basic ${auth}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: order.amount, currency: order.currency }),
      });
      if (!cap.ok) {
        const t = await cap.text().catch(() => '');
        if (!/already.*captured/i.test(t)) console.warn('[verify-payment] capture failed', cap.status, t);
      }
    }

    const notes = order.notes || {};
    const uid = (notes.uid || 'anon').toString();
    const productId = (notes.productId || '').toString();
    const sims = (notes.sims || '').toString();

    const addReport = (notes.addReport || '').toString() === '1';

    if (uid && uid !== 'anon') {
      if (productId === 'report') {
        await redis.set(`ent:${uid}:report`, '1');
      } else if (sims === 'all') {
        await redis.set(`ent:${uid}:all`, '1');
      } else if (sims) {
        const ids = sims.split(',').filter(Boolean);
        if (ids.length) await redis.sadd(`ent:${uid}:sims`, ...ids);
      }
      // Report bought as an add-on alongside a sim tier.
      if (addReport) await redis.set(`ent:${uid}:report`, '1');
    }
  } catch (err) {
    // Don't fail the user's payment confirmation over a grant hiccup — log it.
    // The order is paid; the client re-fetches entitlements on next load.
    console.error('[verify-payment] grant error', err);
  }

  return res.status(200).json({ verified: true, order_id: orderId, payment_id: paymentId });
}
