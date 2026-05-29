import nodemailer from 'nodemailer';
import { env } from './env.js';

const isConfigured = Boolean(env.mailer.host && env.mailer.user && env.mailer.password);

export const mailTransport =
  isConfigured && env.mailer.host
    ? nodemailer.createTransport({
        host: env.mailer.host,
        port: env.mailer.port,
        secure: env.mailer.secure,
        auth: {
          user: env.mailer.user,
          pass: env.mailer.password,
        },
      })
    : null;

export const verifyTransport = async () => {
  if (!mailTransport) return false;
  try {
    await mailTransport.verify();
    return true;
  } catch {
    return false;
  }
};
