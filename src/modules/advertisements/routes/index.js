import { Router } from 'express';
import { auth, validate } from '../../../middleware/index.js';
import { advertisementController } from '../controller/index.js';
import { advertisementValidation } from '../validation/index.js';

export const advertisementRouter = Router();
advertisementRouter.use(auth);
advertisementRouter.get('/', advertisementController.list);
advertisementRouter.post('/', validate(advertisementValidation.create), advertisementController.create);
advertisementRouter.get('/:id', advertisementController.getById);
advertisementRouter.patch('/:id', validate(advertisementValidation.update), advertisementController.update);

