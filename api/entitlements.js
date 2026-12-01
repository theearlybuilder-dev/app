import { Redis } from '@upstash/redis';

const redis = Redis.fromEnv();

// Returns what a user currently owns. Granting only ever happens in
// verify-payment after a real signature check, so reading by uid here is safe:
// the worst a forged uid does is read someone else's unlock list.
//
// HARDENING LATER: verify a Firebase ID token (firebase-admin) instead of
// trusting a raw uid, so a user can only read/act on their own account.
export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');

  const uid = (req.query && req.query.uid ? req.query.uid : '').toString();
  if (!uid) return res.status(400).json({ error: 'uid_required' });

  try {
    const [report, all, sims] = await Promise.all([
      redis.get(`ent:${uid}:report`),
      redis.get(`ent:${uid}:all`),
      redis.smembers(`ent:${uid}:sims`),
    ]);
    return res.status(200).json({
      report: report === '1' || report === 1,
      allSims: all === '1' || all === 1,
      sims: Array.isArray(sims) ? sims : [],
    });
  } catch (err) {
    console.error('[entitlements]', err);
    return res.status(200).json({ report: false, allSims: false, sims: [], error: 'read_failed' });
  }
}
