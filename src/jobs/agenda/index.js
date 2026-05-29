import Agenda from 'agenda';
import { env } from '../../config/env.js';
import { logger } from '../../utils/logger.js';

export const agenda = new Agenda({ db: { address: env.mongodbUri, collection: 'agendaJobs' } });

agenda.define('heartbeat', async () => {
  logger.info('Agenda heartbeat executed');
});

export const startAgenda = async () => {
  await agenda.start();
  await agenda.every('15 minutes', 'heartbeat');
};

