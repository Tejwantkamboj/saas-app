import { Review } from '../review.model.js';

export const reviewRepository = {
  create: async (payload) => Review.create(payload),
  findById: async (id) => Review.findById(id),
  paginate: async (filter, options) => Review.paginate(filter, options),
  updateById: async (id, payload) => Review.findByIdAndUpdate(id, payload, { new: true, runValidators: true }),
};

