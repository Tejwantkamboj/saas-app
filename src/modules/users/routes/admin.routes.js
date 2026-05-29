import { Router } from 'express';
import { PERMISSIONS } from '../../../constants/permissions.js';
import { auth, authorize, validate } from '../../../middleware/index.js';
import { adminUserController } from '../controller/admin.controller.js';
import { createUserValidation, updateUserValidation } from '../validation/index.js';

export const adminUserRouter = Router();

adminUserRouter.use(auth);
adminUserRouter.post('/', authorize(PERMISSIONS.USER_WRITE), validate(createUserValidation), adminUserController.create);
adminUserRouter.get('/', authorize(PERMISSIONS.USER_READ), adminUserController.list);
adminUserRouter.get('/:id', authorize(PERMISSIONS.USER_READ), adminUserController.getById);
adminUserRouter.patch('/:id', authorize(PERMISSIONS.USER_WRITE), validate(updateUserValidation), adminUserController.update);
adminUserRouter.delete('/:id', authorize(PERMISSIONS.USER_WRITE), adminUserController.remove);

