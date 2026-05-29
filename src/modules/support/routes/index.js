import { Router } from 'express';
import { auth, validate } from '../../../middleware/index.js';
import { supportController } from '../controller/index.js';
import { supportValidation } from '../validation/index.js';

export const supportRouter = Router();
supportRouter.use(auth);
supportRouter.get('/', supportController.list);
supportRouter.post('/', validate(supportValidation.create), supportController.create);
supportRouter.get('/:id', supportController.getById);
supportRouter.patch('/:id', validate(supportValidation.update), supportController.update);

