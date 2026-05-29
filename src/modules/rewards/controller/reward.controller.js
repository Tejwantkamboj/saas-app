import { asyncHandler } from '../../../helpers/asyncHandler.js';
import { successResponse } from '../../../helpers/response/success.js';
import { rewardService } from '../service/index.js';

export const rewardController = {
  list: asyncHandler(async (req, res) => successResponse(res, { data: await rewardService.list(req.query, req.query) })),
  create: asyncHandler(async (req, res) => successResponse(res, { statusCode: 201, data: await rewardService.create(req.body) })),
  getById: asyncHandler(async (req, res) => successResponse(res, { data: await rewardService.getById(req.params.id) })),
  update: asyncHandler(async (req, res) => successResponse(res, { data: await rewardService.update(req.params.id, req.body) })),
};

