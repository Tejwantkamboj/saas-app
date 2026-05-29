import { SOCKET_EVENTS } from '../../constants/socketEvents.js';
import { logger } from '../../utils/logger.js';

export const registerConnectionHandler = (io) => {
  io.on(SOCKET_EVENTS.CONNECTION, (socket) => {
    logger.info('Socket connected', { socketId: socket.id, userId: socket.user?.id });
    socket.on(SOCKET_EVENTS.DISCONNECT, () => logger.info('Socket disconnected', { socketId: socket.id }));
  });
};

