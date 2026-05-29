import mongoose from 'mongoose';
import { env } from '../config/env.js';
import { logger } from '../utils/logger.js';

export const connectDatabase = async () => {
  try {
    mongoose.set('strictQuery', true);

    const conn = await mongoose.connect(env.mongodbUri, {
      autoIndex: !env.isProduction,
    });

    logger.info(`MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    logger.error('MongoDB connection failed', {
      message: error.message,
      stack: error.stack,
    });

    process.exit(1);
  }
};

export const disconnectDatabase = async () => {
  try {
    await mongoose.disconnect();

    logger.info('MongoDB disconnected');
  } catch (error) {
    logger.error('MongoDB disconnect failed', {
      message: error.message,
    });
  }
};