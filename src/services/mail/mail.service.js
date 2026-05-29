import { env } from '../../config/env.js';
import { mailTransport } from '../../config/mailer.js';

export const mailService = {
  send: async ({ to, subject, html, text }) => {
    if (!mailTransport) return { skipped: true, reason: 'SMTP is not configured' };
    return mailTransport.sendMail({
      from: env.mailer.from,
      to,
      subject,
      html,
      text,
    });
  },
};
