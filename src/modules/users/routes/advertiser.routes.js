import { Router } from 'express';
import { auth } from '../../../middleware/auth.js';
import { advertiserUserController } from '../controller/advertiser.controller.js';

export const advertiserUserRouter = Router();
advertiserUserRouter.get('/me', auth, advertiserUserController.me);

