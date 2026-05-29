import { Router } from 'express';
import { auth, validate } from '../../../middleware/index.js';
import { subscriptionController } from '../controller/index.js';
import { subscriptionValidation } from '../validation/index.js';

export const subscriptionRouter = Router();
subscriptionRouter.use(auth);
subscriptionRouter.get('/', subscriptionController.list);
subscriptionRouter.post('/', validate(subscriptionValidation.create), subscriptionController.create);
subscriptionRouter.get('/:id', subscriptionController.getById);
subscriptionRouter.patch('/:id', validate(subscriptionValidation.update), subscriptionController.update);

