import admin from 'firebase-admin';
import { env } from './env.js';

export const getFirebaseAdmin = () => {
  if (!admin.apps.length && env.firebase.projectId) {
    admin.initializeApp({
      credential: admin.credential.cert({
        projectId: env.firebase.projectId,
        clientEmail: env.firebase.clientEmail,
        privateKey: env.firebase.privateKey,
      }),
    });
  }
  return admin;
};

