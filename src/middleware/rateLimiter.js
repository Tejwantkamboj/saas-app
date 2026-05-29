import { RateLimiterRedis } from 'rate-limiter-flexible';
import { redis } from '../config/redis.js';
import { env } from '../config/env.js';

const limiter = new RateLimiterRedis({
  storeClient: redis,
  keyPrefix: 'rate_limit',
  points: env.rateLimit.points,
  duration: env.rateLimit.duration,
});

export const rateLimiter = async (req, res, next) => {
  try {
    await limiter.consume(req.ip);
    next();
  } catch {
    res.status(429).json({ success: false, message: 'Too many requests' });
  }
};

