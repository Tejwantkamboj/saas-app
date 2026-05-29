import { socketAuth } from './middleware/index.js';
import { registerConnectionHandler } from './handlers/index.js';

export const registerSocketHandlers = (io) => {
  io.use(socketAuth);
  registerConnectionHandler(io);
};

