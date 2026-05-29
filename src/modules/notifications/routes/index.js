import { Router } from 'express';
import { auth, validate } from '../../../middleware/index.js';
import { notificationController } from '../controller/index.js';
import { notificationValidation } from '../validation/index.js';

export const notificationRouter = Router();
notificationRouter.use(auth);
notificationRouter.get('/', notificationController.list);
notificationRouter.post('/', validate(notificationValidation.create), notificationController.create);
notificationRouter.get('/:id', notificationController.getById);
notificationRouter.patch('/:id', validate(notificationValidation.update), notificationController.update);

