import { redis } from '../../config/redis.js';

export const cacheService = {
  get: async (key) => {
    const value = await redis.get(key);
    return value ? JSON.parse(value) : null;
  },
  set: async (key, value, ttlSeconds = 300) => redis.set(key, JSON.stringify(value), 'EX', ttlSeconds),
  del: async (key) => redis.del(key),
};

