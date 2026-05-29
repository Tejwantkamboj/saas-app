import { Router } from 'express';
import { validate } from '../../../middleware/validate.js';
import { authController } from '../controller/auth.controller.js';
import { loginValidation, refreshValidation, registerValidation } from '../validation/index.js';

export const authRouter = Router();
authRouter.post('/register', validate(registerValidation), authController.register);
authRouter.post('/login', validate(loginValidation), authController.login);
authRouter.post('/refresh', validate(refreshValidation), authController.refresh);

