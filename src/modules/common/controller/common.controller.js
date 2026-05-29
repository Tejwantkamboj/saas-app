import { asyncHandler } from '../../../helpers/asyncHandler.js';
import { successResponse } from '../../../helpers/response/success.js';
import { commonService } from '../service/index.js';

export const commonController = {
  list: asyncHandler(async (req, res) => successResponse(res, { data: await commonService.list(req.query, req.query) })),
  create: asyncHandler(async (req, res) => successResponse(res, { statusCode: 201, data: await commonService.create(req.body) })),
  getById: asyncHandler(async (req, res) => successResponse(res, { data: await commonService.getById(req.params.id) })),
  update: asyncHandler(async (req, res) => successResponse(res, { data: await commonService.update(req.params.id, req.body) })),
};

