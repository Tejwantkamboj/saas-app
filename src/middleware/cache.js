import { redis } from '../config/redis.js';

export const cache = (ttlSeconds = 60) => async (req, res, next) => {
  const key = `cache:${req.originalUrl}`;
  const cached = await redis.get(key);
  if (cached) {
    return res.json(JSON.parse(cached));
  }

  const originalJson = res.json.bind(res);
  res.json = (body) => {
    redis.set(key, JSON.stringify(body), 'EX', ttlSeconds).catch(() => undefined);
    return originalJson(body);
  };
  return next();
};

