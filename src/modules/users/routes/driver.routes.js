import { Router } from 'express';
import { auth } from '../../../middleware/auth.js';
import { driverUserController } from '../controller/driver.controller.js';

export const driverUserRouter = Router();
driverUserRouter.get('/me', auth, driverUserController.me);

