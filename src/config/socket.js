import { Server } from 'socket.io';
import { env } from './env.js';
import { registerSocketHandlers } from '../sockets/index.js';
import { logger } from '../utils/logger.js';

let io;

export const initSocket = (httpServer) => {
  io = new Server(httpServer, {
    cors: {
      origin: env.clientUrl,
      credentials: true,
    },
  });
  registerSocketHandlers(io);
  logger.info('Socket.IO initialized');
  return io;
};

export const getSocket = () => io;

