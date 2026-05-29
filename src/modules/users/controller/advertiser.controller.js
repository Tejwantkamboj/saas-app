import { asyncHandler } from '../../../helpers/asyncHandler.js';
import { successResponse } from '../../../helpers/response/success.js';

export const advertiserUserController = {
  me: asyncHandler(async (req, res) => successResponse(res, { data: req.user })),
};

