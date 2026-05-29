import { createQueue } from '../../config/bullmq.js';
import { QUEUE_NAMES } from '../../constants/queueNames.js';

export const emailQueue = createQueue(QUEUE_NAMES.EMAIL);
export const enqueueEmail = async (payload) => emailQueue.add('send-email', payload);

