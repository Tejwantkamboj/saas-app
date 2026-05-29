import { env } from '../config/env.js';
import { logger } from '../utils/logger.js';

export const errorHandler = (error, _req, res, _next) => {
  const statusCode = error.statusCode || 500;
  const message = error.isOperational ? error.message : 'Internal server error';

  logger.error(error.message, {
    stack: error.stack,
    statusCode,
    details: error.details,
  });

  res.status(statusCode).json({
    success: false,
    message,
    details: error.details || undefined,
    stack: env.isProduction ? undefined : error.stack,
  });
};

