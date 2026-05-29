import { asyncHandler } from '../../../helpers/asyncHandler.js';
import { successResponse } from '../../../helpers/response/success.js';
import { subscriptionService } from '../service/index.js';

export const subscriptionController = {
  list: asyncHandler(async (req, res) => successResponse(res, { data: await subscriptionService.list(req.query, req.query) })),
  create: asyncHandler(async (req, res) => successResponse(res, { statusCode: 201, data: await subscriptionService.create(req.body) })),
  getById: asyncHandler(async (req, res) => successResponse(res, { data: await subscriptionService.getById(req.params.id) })),
  update: asyncHandler(async (req, res) => successResponse(res, { data: await subscriptionService.update(req.params.id, req.body) })),
};

