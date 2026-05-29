import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';

export const signAccessToken = (user) =>
  jwt.sign({ sub: user.id, role: user.role, permissions: user.permissions || [] }, env.jwt.secret, {
    expiresIn: env.jwt.expiresIn,
  });

export const signRefreshToken = (user) =>
  jwt.sign({ sub: user.id, tokenType: 'refresh' }, env.jwt.refreshSecret, {
    expiresIn: env.jwt.refreshExpiresIn,
  });

export const verifyAccessToken = (token) => jwt.verify(token, env.jwt.secret);
export const verifyRefreshToken = (token) => jwt.verify(token, env.jwt.refreshSecret);

