import { Redis } from '@upstash/redis';
import crypto from 'crypto';

const redis = Redis.fromEnv();

// Per-event Redis keys. Each event tracks unique visitors (dedup set) and a
// monotonic counter of unique hits. `visit` and `report` predate the onboarding
// funnel and keep their original key names for continuity.
const EVENT_KEYS = {
  visit: { set: 'unique_visitors', count: 'unique_visits' },
  report: { set: 'unique_reporters', count: 'unique_reports' },
  onboarding_start: { set: 'onb_start_set', count: 'onb_start' },
  onboarding_path_quizzes: { set: 'onb_path_quizzes_set', count: 'onb_path_quizzes' },
  onboarding_path_sims: { set: 'onb_path_sims_set', count: 'onb_path_sims' },
  onboarding_path_tour: { set: 'onb_path_tour_set', count: 'onb_path_tour' },
  onboarding_complete: { set: 'onb_complete_set', count: 'onb_complete' },
  onboarding_skipped: { set: 'onb_skipped_set', count: 'onb_skipped' },
  sim_1_done: { set: 'sim_1_done_set', count: 'sim_1_done' },
  sim_2_done: { set: 'sim_2_done_set', count: 'sim_2_done' },
};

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

    const rawEvent = (req.query?.event || 'visit').toString();
    const event = EVENT_KEYS[rawEvent] ? rawEvent : 'visit';
    const keys = EVENT_KEYS[event];

    if (req.method === 'POST') {
      const added = await redis.sadd(keys.set, visitorHash);
      if (added === 1) await redis.incr(keys.count);
    }

    const eventNames = Object.keys(EVENT_KEYS);
    const values = await Promise.all(eventNames.map((n) => redis.get(EVENT_KEYS[n].count)));
    const counts = {};
    eventNames.forEach((n, i) => { counts[n] = Number(values[i] || 0); });

    return res.status(200).json({
      count: counts.visit,
      reports: counts.report,
      events: counts,
    });
  } catch (err) {
    return res.status(200).json({ count: null, error: String(err?.message || err) });
  }
}
