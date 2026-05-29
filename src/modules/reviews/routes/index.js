import { Router } from 'express';
import { auth, validate } from '../../../middleware/index.js';
import { reviewController } from '../controller/index.js';
import { reviewValidation } from '../validation/index.js';

export const reviewRouter = Router();
reviewRouter.use(auth);
reviewRouter.get('/', reviewController.list);
reviewRouter.post('/', validate(reviewValidation.create), reviewController.create);
reviewRouter.get('/:id', reviewController.getById);
reviewRouter.patch('/:id', validate(reviewValidation.update), reviewController.update);

