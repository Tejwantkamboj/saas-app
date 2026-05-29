import { asyncHandler } from '../../../helpers/asyncHandler.js';
import { successResponse } from '../../../helpers/response/success.js';
import { walletService } from '../service/index.js';

export const walletController = {
  list: asyncHandler(async (req, res) => successResponse(res, { data: await walletService.list(req.query, req.query) })),
  create: asyncHandler(async (req, res) => successResponse(res, { statusCode: 201, data: await walletService.create(req.body) })),
  getById: asyncHandler(async (req, res) => successResponse(res, { data: await walletService.getById(req.params.id) })),
  update: asyncHandler(async (req, res) => successResponse(res, { data: await walletService.update(req.params.id, req.body) })),
};

