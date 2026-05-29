import { Router } from 'express';
import { auth, validate } from '../../../middleware/index.js';
import { settingController } from '../controller/index.js';
import { settingValidation } from '../validation/index.js';

export const settingRouter = Router();
settingRouter.use(auth);
settingRouter.get('/', settingController.list);
settingRouter.post('/', validate(settingValidation.create), settingController.create);
settingRouter.get('/:id', settingController.getById);
settingRouter.patch('/:id', validate(settingValidation.update), settingController.update);

