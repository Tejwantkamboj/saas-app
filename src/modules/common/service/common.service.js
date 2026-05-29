import { AppError } from '../../../helpers/errors/AppError.js';
import { commonRepository } from '../repository/index.js';

export const commonService = {
  create: async (payload) => commonRepository.create(payload),
  getById: async (id) => {
    const entity = await commonRepository.findById(id);
    if (!entity || entity.isDeleted) throw new AppError('Common not found', 404);
    return entity;
  },
  list: async (filter, options) => commonRepository.paginate({ ...filter, isDeleted: false }, options),
  update: async (id, payload) => commonRepository.updateById(id, payload),
};

