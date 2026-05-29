import { asyncHandler } from '../../../helpers/asyncHandler.js';
import { successResponse } from '../../../helpers/response/success.js';
import { supportService } from '../service/index.js';

export const supportController = {
  list: asyncHandler(async (req, res) => successResponse(res, { data: await supportService.list(req.query, req.query) })),
  create: asyncHandler(async (req, res) => successResponse(res, { statusCode: 201, data: await supportService.create(req.body) })),
  getById: asyncHandler(async (req, res) => successResponse(res, { data: await supportService.getById(req.params.id) })),
  update: asyncHandler(async (req, res) => successResponse(res, { data: await supportService.update(req.params.id, req.body) })),
};

