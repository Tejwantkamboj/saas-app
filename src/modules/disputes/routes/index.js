import { Router } from 'express';
import { auth, validate } from '../../../middleware/index.js';
import { disputeController } from '../controller/index.js';
import { disputeValidation } from '../validation/index.js';

export const disputeRouter = Router();
disputeRouter.use(auth);
disputeRouter.get('/', disputeController.list);
disputeRouter.post('/', validate(disputeValidation.create), disputeController.create);
disputeRouter.get('/:id', disputeController.getById);
disputeRouter.patch('/:id', validate(disputeValidation.update), disputeController.update);

