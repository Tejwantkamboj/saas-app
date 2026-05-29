import { asyncHandler } from '../../../helpers/asyncHandler.js';
import { successResponse } from '../../../helpers/response/success.js';
import { tripService } from '../service/index.js';

export const tripController = {
  list: asyncHandler(async (req, res) => successResponse(res, { data: await tripService.list(req.query, req.query) })),
  create: asyncHandler(async (req, res) => successResponse(res, { statusCode: 201, data: await tripService.create(req.body) })),
  getById: asyncHandler(async (req, res) => successResponse(res, { data: await tripService.getById(req.params.id) })),
  update: asyncHandler(async (req, res) => successResponse(res, { data: await tripService.update(req.params.id, req.body) })),
};

