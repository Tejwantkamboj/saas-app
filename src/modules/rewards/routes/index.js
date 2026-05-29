import { Router } from 'express';
import { auth, validate } from '../../../middleware/index.js';
import { rewardController } from '../controller/index.js';
import { rewardValidation } from '../validation/index.js';

export const rewardRouter = Router();
rewardRouter.use(auth);
rewardRouter.get('/', rewardController.list);
rewardRouter.post('/', validate(rewardValidation.create), rewardController.create);
rewardRouter.get('/:id', rewardController.getById);
rewardRouter.patch('/:id', validate(rewardValidation.update), rewardController.update);

