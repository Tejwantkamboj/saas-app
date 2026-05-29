import { Router } from 'express';
import { auth } from '../../../middleware/auth.js';
import { customerUserController } from '../controller/customer.controller.js';

export const customerUserRouter = Router();
customerUserRouter.get('/me', auth, customerUserController.me);

