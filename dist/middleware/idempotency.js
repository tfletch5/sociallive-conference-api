import { redis } from '../lib/redis';
// Simple idempotency implementation using Redis. Header: Idempotency-Key
export async function idempotency(req, res, next) {
    if (!['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method))
        return next();
    const key = req.header('Idempotency-Key');
    if (!key)
        return next();
    const redisKey = `idem:${key}`;
    const exists = await redis.exists(redisKey);
    if (exists)
        return res.status(409).json({ error: 'Duplicate request' });
    await redis.set(redisKey, '1', 'EX', 60 * 10); // 10 min TTL
    next();
}
