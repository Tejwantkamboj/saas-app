import { Router } from 'express';
import { auth, validate } from '../../../middleware/index.js';
import { commonController } from '../controller/index.js';
import { commonValidation } from '../validation/index.js';

export const commonRouter = Router();
commonRouter.use(auth);
commonRouter.get('/', commonController.list);
commonRouter.post('/', validate(commonValidation.create), commonController.create);
commonRouter.get('/:id', commonController.getById);
commonRouter.patch('/:id', validate(commonValidation.update), commonController.update);

