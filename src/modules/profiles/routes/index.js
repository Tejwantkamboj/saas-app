import { Router } from 'express';
import { auth, validate } from '../../../middleware/index.js';
import { profileController } from '../controller/index.js';
import { profileValidation } from '../validation/index.js';

export const profileRouter = Router();
profileRouter.use(auth);
profileRouter.get('/', profileController.list);
profileRouter.post('/', validate(profileValidation.create), profileController.create);
profileRouter.get('/:id', profileController.getById);
profileRouter.patch('/:id', validate(profileValidation.update), profileController.update);

