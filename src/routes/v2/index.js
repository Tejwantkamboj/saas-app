import { Router } from 'express';

export const v2Router = Router();
v2Router.get('/health', (_req, res) => res.json({ success: true, version: 'v2' }));

