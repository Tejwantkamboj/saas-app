import { asyncHandler } from '../../../helpers/asyncHandler.js';
import { successResponse } from '../../../helpers/response/success.js';
import { authService } from '../service/auth.service.js';

export const authController = {
  register: asyncHandler(async (req, res) => {
    const data = await authService.register(req.body);
    return successResponse(res, { statusCode: 201, message: 'Registration successful', data });
  }),
  login: asyncHandler(async (req, res) => {
    const data = await authService.login(req.body);
    return successResponse(res, { message: 'Login successful', data });
  }),
  refresh: asyncHandler(async (req, res) => {
    const data = await authService.refresh(req.body.refreshToken);
    return successResponse(res, { message: 'Token refreshed', data });
  }),
};

