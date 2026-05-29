import { asyncHandler } from '../../../helpers/asyncHandler.js';
import { successResponse } from '../../../helpers/response/success.js';
import { pick } from '../../../helpers/pick.js';
import { userService } from '../service/user.service.js';

export const adminUserController = {
  create: asyncHandler(async (req, res) => {
    const user = await userService.createUser(req.body);
    return successResponse(res, { statusCode: 201, message: 'User created', data: user });
  }),
  list: asyncHandler(async (req, res) => {
    const filter = pick(req.query, ['role', 'isActive']);
    const options = pick(req.query, ['page', 'limit', 'sortBy', 'sortOrder']);
    const data = await userService.listUsers({ ...filter, isDeleted: false }, options);
    return successResponse(res, { data });
  }),
  getById: asyncHandler(async (req, res) => {
    const user = await userService.getUserById(req.params.id);
    return successResponse(res, { data: user });
  }),
  update: asyncHandler(async (req, res) => {
    const user = await userService.updateUser(req.params.id, req.body);
    return successResponse(res, { message: 'User updated', data: user });
  }),
  remove: asyncHandler(async (req, res) => {
    await userService.deleteUser(req.params.id);
    return successResponse(res, { message: 'User deleted' });
  }),
};

