import { asyncHandler } from '../../../helpers/asyncHandler.js';
import { successResponse } from '../../../helpers/response/success.js';
import { notificationService } from '../service/index.js';

export const notificationController = {
  list: asyncHandler(async (req, res) => successResponse(res, { data: await notificationService.list(req.query, req.query) })),
  create: asyncHandler(async (req, res) => successResponse(res, { statusCode: 201, data: await notificationService.create(req.body) })),
  getById: asyncHandler(async (req, res) => successResponse(res, { data: await notificationService.getById(req.params.id) })),
  update: asyncHandler(async (req, res) => successResponse(res, { data: await notificationService.update(req.params.id, req.body) })),
};

