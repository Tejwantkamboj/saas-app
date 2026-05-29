import { asyncHandler } from '../../../helpers/asyncHandler.js';
import { successResponse } from '../../../helpers/response/success.js';
import { reportService } from '../service/index.js';

export const reportController = {
  list: asyncHandler(async (req, res) => successResponse(res, { data: await reportService.list(req.query, req.query) })),
  create: asyncHandler(async (req, res) => successResponse(res, { statusCode: 201, data: await reportService.create(req.body) })),
  getById: asyncHandler(async (req, res) => successResponse(res, { data: await reportService.getById(req.params.id) })),
  update: asyncHandler(async (req, res) => successResponse(res, { data: await reportService.update(req.params.id, req.body) })),
};

