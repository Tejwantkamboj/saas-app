import { fileURLToPath } from 'node:url';
import { createWorker } from '../../config/bullmq.js';
import { QUEUE_NAMES } from '../../constants/queueNames.js';
import { logger } from '../../utils/logger.js';

const processorPath = fileURLToPath(new URL('../consumers/email.consumer.js', import.meta.url));

export const emailWorker = createWorker(QUEUE_NAMES.EMAIL, processorPath);
emailWorker.on('failed', (job, error) => logger.error('Email job failed', { jobId: job?.id, error }));

