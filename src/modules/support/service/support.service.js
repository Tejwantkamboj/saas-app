import { AppError } from '../../../helpers/errors/AppError.js';
import { supportRepository } from '../repository/index.js';

export const supportService = {
  create: async (payload) => supportRepository.create(payload),
  getById: async (id) => {
    const entity = await supportRepository.findById(id);
    if (!entity || entity.isDeleted) throw new AppError('Support not found', 404);
    return entity;
  },
  list: async (filter, options) => supportRepository.paginate({ ...filter, isDeleted: false }, options),
  update: async (id, payload) => supportRepository.updateById(id, payload),
};

