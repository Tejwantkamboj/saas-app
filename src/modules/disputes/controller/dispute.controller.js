import { asyncHandler } from '../../../helpers/asyncHandler.js';
import { successResponse } from '../../../helpers/response/success.js';
import { disputeService } from '../service/index.js';

export const disputeController = {
  list: asyncHandler(async (req, res) => successResponse(res, { data: await disputeService.list(req.query, req.query) })),
  create: asyncHandler(async (req, res) => successResponse(res, { statusCode: 201, data: await disputeService.create(req.body) })),
  getById: asyncHandler(async (req, res) => successResponse(res, { data: await disputeService.getById(req.params.id) })),
  update: asyncHandler(async (req, res) => successResponse(res, { data: await disputeService.update(req.params.id, req.body) })),
};

