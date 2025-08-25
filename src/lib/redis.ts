import Redis from 'ioredis';
import { env } from '../config/env.js';

type MinimalRedis = {
  exists: (key: string) => Promise<number>;
  set: (...args: any[]) => Promise<'OK' | null>;
};

function createRedis(): MinimalRedis {
  // If no REDIS_URL provided, return a no-op mock implementation.
  if (!env.REDIS_URL) {
    return {
      exists: async () => 0,
      set: async () => 'OK',
    };
  }

  // Configure ioredis to avoid noisy retries/offline queue.
  const client = new Redis(env.REDIS_URL, {
    lazyConnect: true,
    maxRetriesPerRequest: 0,
    enableOfflineQueue: false,
  });

  // Swallow connection errors so the app can continue without Redis.
  client.on('error', () => {
    // Intentionally no-op; middleware will handle failures gracefully.
  });

  return client as unknown as MinimalRedis;
}

export const redis = createRedis();

export const LEADERBOARD_KEY = (eventId: string) => `leaderboard:${eventId}`;
