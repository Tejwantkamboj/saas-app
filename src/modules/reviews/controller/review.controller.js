import { asyncHandler } from '../../../helpers/asyncHandler.js';
import { successResponse } from '../../../helpers/response/success.js';
import { reviewService } from '../service/index.js';

export const reviewController = {
  list: asyncHandler(async (req, res) => successResponse(res, { data: await reviewService.list(req.query, req.query) })),
  create: asyncHandler(async (req, res) => successResponse(res, { statusCode: 201, data: await reviewService.create(req.body) })),
  getById: asyncHandler(async (req, res) => successResponse(res, { data: await reviewService.getById(req.params.id) })),
  update: asyncHandler(async (req, res) => successResponse(res, { data: await reviewService.update(req.params.id, req.body) })),
};

