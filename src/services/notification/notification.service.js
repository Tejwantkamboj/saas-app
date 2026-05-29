import { mailService } from '../mail/index.js';
import { pushService } from '../firebase/index.js';

export const notificationService = {
  email: async (payload) => mailService.send(payload),
  push: async (payload) => pushService.sendToToken(payload),
};

