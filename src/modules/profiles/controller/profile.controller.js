import { asyncHandler } from '../../../helpers/asyncHandler.js';
import { successResponse } from '../../../helpers/response/success.js';
import { profileService } from '../service/index.js';

export const profileController = {
  list: asyncHandler(async (req, res) => successResponse(res, { data: await profileService.list(req.query, req.query) })),
  create: asyncHandler(async (req, res) => successResponse(res, { statusCode: 201, data: await profileService.create(req.body) })),
  getById: asyncHandler(async (req, res) => successResponse(res, { data: await profileService.getById(req.params.id) })),
  update: asyncHandler(async (req, res) => successResponse(res, { data: await profileService.update(req.params.id, req.body) })),
};

