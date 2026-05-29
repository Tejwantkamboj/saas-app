import { AppError } from '../../../helpers/errors/AppError.js';
import { reviewRepository } from '../repository/index.js';

export const reviewService = {
  create: async (payload) => reviewRepository.create(payload),
  getById: async (id) => {
    const entity = await reviewRepository.findById(id);
    if (!entity || entity.isDeleted) throw new AppError('Review not found', 404);
    return entity;
  },
  list: async (filter, options) => reviewRepository.paginate({ ...filter, isDeleted: false }, options),
  update: async (id, payload) => reviewRepository.updateById(id, payload),
};

