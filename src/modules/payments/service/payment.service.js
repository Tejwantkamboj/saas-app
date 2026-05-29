import { AppError } from '../../../helpers/errors/AppError.js';
import { paymentRepository } from '../repository/index.js';

export const paymentService = {
  create: async (payload) => paymentRepository.create(payload),
  getById: async (id) => {
    const entity = await paymentRepository.findById(id);
    if (!entity || entity.isDeleted) throw new AppError('Payment not found', 404);
    return entity;
  },
  list: async (filter, options) => paymentRepository.paginate({ ...filter, isDeleted: false }, options),
  update: async (id, payload) => paymentRepository.updateById(id, payload),
};

