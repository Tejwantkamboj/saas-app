import { Router } from 'express';
import { auth, validate } from '../../../middleware/index.js';
import { tripController } from '../controller/index.js';
import { tripValidation } from '../validation/index.js';

export const tripRouter = Router();
tripRouter.use(auth);
tripRouter.get('/', tripController.list);
tripRouter.post('/', validate(tripValidation.create), tripController.create);
tripRouter.get('/:id', tripController.getById);
tripRouter.patch('/:id', validate(tripValidation.update), tripController.update);

