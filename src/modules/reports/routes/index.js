import { Router } from 'express';
import { auth, validate } from '../../../middleware/index.js';
import { reportController } from '../controller/index.js';
import { reportValidation } from '../validation/index.js';

export const reportRouter = Router();
reportRouter.use(auth);
reportRouter.get('/', reportController.list);
reportRouter.post('/', validate(reportValidation.create), reportController.create);
reportRouter.get('/:id', reportController.getById);
reportRouter.patch('/:id', validate(reportValidation.update), reportController.update);

