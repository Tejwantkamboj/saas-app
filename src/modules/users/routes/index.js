import { Router } from 'express';
import { adminUserRouter } from './admin.routes.js';
import { customerUserRouter } from './customer.routes.js';
import { driverUserRouter } from './driver.routes.js';
import { advertiserUserRouter } from './advertiser.routes.js';

export const userRouter = Router();
userRouter.use('/admin/users', adminUserRouter);
userRouter.use('/customers', customerUserRouter);
userRouter.use('/drivers', driverUserRouter);
userRouter.use('/advertisers', advertiserUserRouter);

