import { getFirebaseAdmin } from '../../config/firebase.js';

export const pushService = {
  sendToToken: async ({ token, title, body, data = {} }) =>
    getFirebaseAdmin().messaging().send({ token, notification: { title, body }, data }),
};

