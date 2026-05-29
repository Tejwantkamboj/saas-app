import { asyncHandler } from '../../../helpers/asyncHandler.js';
import { successResponse } from '../../../helpers/response/success.js';
import { advertisementService } from '../service/index.js';

export const advertisementController = {
  list: asyncHandler(async (req, res) => successResponse(res, { data: await advertisementService.list(req.query, req.query) })),
  create: asyncHandler(async (req, res) => successResponse(res, { statusCode: 201, data: await advertisementService.create(req.body) })),
  getById: asyncHandler(async (req, res) => successResponse(res, { data: await advertisementService.getById(req.params.id) })),
  update: asyncHandler(async (req, res) => successResponse(res, { data: await advertisementService.update(req.params.id, req.body) })),
};

