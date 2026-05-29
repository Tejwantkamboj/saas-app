import { Router } from 'express';
import { auth, validate } from '../../../middleware/index.js';
import { analyticController } from '../controller/index.js';
import { analyticValidation } from '../validation/index.js';

export const analyticRouter = Router();
analyticRouter.use(auth);
analyticRouter.get('/', analyticController.list);
analyticRouter.post('/', validate(analyticValidation.create), analyticController.create);
analyticRouter.get('/:id', analyticController.getById);
analyticRouter.patch('/:id', validate(analyticValidation.update), analyticController.update);

