import { priceFor, applyCoupon } from '../lib/pricing.js';

// Validates a coupon against a product for this visitor's country and returns
// the discounted price to preview. The real discount is re-applied in
// create-order, so this is display-only.
export default function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  const q = req.query || {};
  const country = (req.headers['x-vercel-ip-country'] || '').toString() || (q.cc || 'US');
  const base = priceFor(q.productId, country);
  if (!base) return res.status(400).json({ error: 'unknown_product' });

  const r = applyCoupon(base, q.code);
  if (!r.coupon || r.coupon.valid === false) {
    return res.status(200).json({ valid: false });
  }
  return res.status(200).json({
    valid: true,
    code: r.coupon.code,
    label: r.coupon.label,
    originalDisplay: r.originalDisplay || base.display,
    display: r.display,
  });
}
