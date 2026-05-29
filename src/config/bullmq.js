import { Queue, Worker, QueueEvents } from 'bullmq';
import { redis } from './redis.js';

export const createQueue = (name, options = {}) =>
  new Queue(name, {
    connection: redis,
    defaultJobOptions: {
      attempts: 3,
      backoff: { type: 'exponential', delay: 5000 },
      removeOnComplete: 1000,
      removeOnFail: 5000,
      ...options.defaultJobOptions,
    },
    ...options,
  });

export const createWorker = (name, processor, options = {}) =>
  new Worker(name, processor, {
    connection: redis,
    concurrency: options.concurrency || 5,
    ...options,
  });

export const createQueueEvents = (name) => new QueueEvents(name, { connection: redis });

