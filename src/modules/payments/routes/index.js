import { Router } from 'express';
import { auth, validate } from '../../../middleware/index.js';
import { paymentController } from '../controller/index.js';
import { paymentValidation } from '../validation/index.js';

export const paymentRouter = Router();
paymentRouter.use(auth);
paymentRouter.get('/', paymentController.list);
paymentRouter.post('/', validate(paymentValidation.create), paymentController.create);
paymentRouter.get('/:id', paymentController.getById);
paymentRouter.patch('/:id', validate(paymentValidation.update), paymentController.update);

