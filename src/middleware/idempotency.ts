import { Request, Response, NextFunction } from 'express';
import { redis } from '../lib/redis.js';

// Simple idempotency implementation using Redis. Header: Idempotency-Key
export async function idempotency(req: Request, res: Response, next: NextFunction) {
  if (!['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method)) return next();
  const key = req.header('Idempotency-Key');
  if (!key) return next();
  const redisKey = `idem:${key}`;
  try {
    const exists = await redis.exists(redisKey);
    if (exists) return res.status(409).json({ error: 'Duplicate request' });
    await redis.set(redisKey, '1', 'EX', 60 * 10); // 10 min TTL
  } catch (_) {
    // Redis unavailable; proceed without idempotency enforcement.
  }
  next();
}
