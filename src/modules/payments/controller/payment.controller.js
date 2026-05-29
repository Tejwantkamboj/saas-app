import { asyncHandler } from '../../../helpers/asyncHandler.js';
import { successResponse } from '../../../helpers/response/success.js';
import { paymentService } from '../service/index.js';

export const paymentController = {
  list: asyncHandler(async (req, res) => successResponse(res, { data: await paymentService.list(req.query, req.query) })),
  create: asyncHandler(async (req, res) => successResponse(res, { statusCode: 201, data: await paymentService.create(req.body) })),
  getById: asyncHandler(async (req, res) => successResponse(res, { data: await paymentService.getById(req.params.id) })),
  update: asyncHandler(async (req, res) => successResponse(res, { data: await paymentService.update(req.params.id, req.body) })),
};

