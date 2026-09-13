import { Redis } from '@upstash/redis';
import crypto from 'crypto';

const redis = Redis.fromEnv();

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Access-Control-Allow-Origin', '*');

  try {
    const fwd = req.headers['x-forwarded-for'];
    const ip = (Array.isArray(fwd) ? fwd[0] : (fwd || '').split(',')[0]).trim()
      || req.headers['x-real-ip']
      || req.socket?.remoteAddress
      || 'unknown';
    const ua = req.headers['user-agent'] || '';
    const salt = process.env.VIEW_COUNTER_SALT || 'earlybuilder-2026-v1';
    const visitorHash = crypto
      .createHash('sha256')
      .update(`${ip}|${ua}|${salt}`)
      .digest('hex');

    if (req.method === 'POST') {
      const added = await redis.sadd('unique_visitors', visitorHash);
      if (added === 1) {
        await redis.incr('unique_visits');
      }
    }

    const count = (await redis.get('unique_visits')) || 0;
    return res.status(200).json({ count: Number(count) });
  } catch (err) {
    return res.status(200).json({ count: null, error: String(err?.message || err) });
  }
}
