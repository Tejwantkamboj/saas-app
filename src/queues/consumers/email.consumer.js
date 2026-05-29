import { mailService } from '../../services/mail/index.js';

export const processEmailJob = async (job) => mailService.send(job.data);

