import { catalog } from '../lib/pricing.js';

// Returns the geo-priced catalog so the buy UI can show correct local prices.
// Price is derived from the visitor's country (Vercel's edge geo header).
export default function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  const country = (req.headers['x-vercel-ip-country'] || '').toString() || 'US';
  return res.status(200).json(catalog(country));
}
