import http from 'node:http';
import { app } from './app.js';
import { connectDatabase, env, initSocket } from './config/index.js';
import { startAgenda } from './jobs/index.js';
import './queues/workers/index.js';
import { logger } from './utils/logger.js';

const server = http.createServer(app);

const startServer = async () => {
  await connectDatabase();
  initSocket(server);
  await startAgenda();

  server.listen(env.port, () => {
    logger.info(`Server listening on port ${env.port}`);
  });
};

const shutdown = async (signal) => {
  logger.info(`${signal} received. Shutting down gracefully.`);
  server.close(() => {
    process.exit(0);
  });
};

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
process.on('unhandledRejection', (error) => {
  console.error('UNHANDLED REJECTION:', error);
  logger.error('Unhandled rejection', {
    message: error?.message,
    stack: error?.stack,
    error,
  });
  process.exit(1);
});
process.on('uncaughtException', (error) => {
  console.error('UNCAUGHT EXCEPTION:', error);
  logger.error('Uncaught exception', {
    message: error?.message,
    stack: error?.stack,
    error,
  });
  process.exit(1);
});

startServer().catch((error) => {
  console.error('STARTUP FAILED:', error);
  logger.error('Server failed to start', {
    message: error?.message,
    stack: error?.stack,
    error,
  });
  process.exit(1);
});

