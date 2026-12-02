import { Redis } from '@upstash/redis';
import { BASE_USD, validateSimSelection, TIER_COUNT, freeCoupon } from '../lib/pricing.js';

const redis = Redis.fromEnv();

// Redeems a FREE coupon (e.g. a launch giveaway code) WITHOUT a payment. The
// coupon is validated SERVER-SIDE via freeCoupon(), so the browser can't fake a
// free grant without a real, unexpired free code. We grant exactly the
// product/sims requested, the same way verify-payment does after a real charge.
//
// Note: a free code is, by design, a public "unlock this for $0" string — anyone
// who has it can grant it to their own account until it expires. That blast
// radius is bounded by the coupon's `expires`, not by who knows the code.
export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'method_not_allowed' });
  }

  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch { body = {}; } }
  body = body || {};

  // 1) The code must be a real, unexpired free coupon.
  if (!freeCoupon(body.coupon)) {
    return res.status(400).json({ error: 'invalid_or_expired_coupon' });
  }

  // 2) Known product.
  const productId = (body.productId || '').toString();
  if (BASE_USD[productId] == null) {
    return res.status(400).json({ error: 'unknown_product' });
  }

  // 3) A free grant has to attach to a real signed-in account.
  const uid = typeof body.uid === 'string' ? body.uid.slice(0, 40) : '';
  if (!uid || uid === 'anon') {
    return res.status(400).json({ error: 'sign_in_required' });
  }

  // 4) For a sim tier, validate the exact sims (same rules as a paid order) so
  //    the buyer can't claim more sims than the tier allows.
  let simIds = null;
  if (TIER_COUNT[productId] != null) {
    const sel = validateSimSelection(productId, body.simIds);
    if (!sel.ok) return res.status(400).json({ error: sel.error });
    simIds = sel.ids;
  }
  const addReport = body.includeReport === true && TIER_COUNT[productId] != null;

  // 5) Grant — idempotent, identical to verify-payment's grant block.
  try {
    if (productId === 'report') {
      await redis.set(`ent:${uid}:report`, '1');
    } else if (simIds === 'all') {
      await redis.set(`ent:${uid}:all`, '1');
    } else if (Array.isArray(simIds) && simIds.length) {
      await redis.sadd(`ent:${uid}:sims`, ...simIds);
    }
    if (addReport) await redis.set(`ent:${uid}:report`, '1');
  } catch (err) {
    console.error('[redeem-coupon] grant error', err);
    return res.status(500).json({ error: 'grant_failed' });
  }

  return res.status(200).json({ granted: true, productId });
}
