import { asyncHandler } from '../../../helpers/asyncHandler.js';
import { successResponse } from '../../../helpers/response/success.js';
import { settingService } from '../service/index.js';

export const settingController = {
  list: asyncHandler(async (req, res) => successResponse(res, { data: await settingService.list(req.query, req.query) })),
  create: asyncHandler(async (req, res) => successResponse(res, { statusCode: 201, data: await settingService.create(req.body) })),
  getById: asyncHandler(async (req, res) => successResponse(res, { data: await settingService.getById(req.params.id) })),
  update: asyncHandler(async (req, res) => successResponse(res, { data: await settingService.update(req.params.id, req.body) })),
};

