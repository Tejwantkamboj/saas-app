import { asyncHandler } from '../../../helpers/asyncHandler.js';
import { successResponse } from '../../../helpers/response/success.js';
import { analyticService } from '../service/index.js';

export const analyticController = {
  list: asyncHandler(async (req, res) => successResponse(res, { data: await analyticService.list(req.query, req.query) })),
  create: asyncHandler(async (req, res) => successResponse(res, { statusCode: 201, data: await analyticService.create(req.body) })),
  getById: asyncHandler(async (req, res) => successResponse(res, { data: await analyticService.getById(req.params.id) })),
  update: asyncHandler(async (req, res) => successResponse(res, { data: await analyticService.update(req.params.id, req.body) })),
};

