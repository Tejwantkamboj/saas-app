import { Router } from 'express';
import { auth, validate } from '../../../middleware/index.js';
import { walletController } from '../controller/index.js';
import { walletValidation } from '../validation/index.js';

export const walletRouter = Router();
walletRouter.use(auth);
walletRouter.get('/', walletController.list);
walletRouter.post('/', validate(walletValidation.create), walletController.create);
walletRouter.get('/:id', walletController.getById);
walletRouter.patch('/:id', validate(walletValidation.update), walletController.update);

