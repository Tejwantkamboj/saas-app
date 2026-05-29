import { AppError } from '../../../helpers/errors/AppError.js';
import { settingRepository } from '../repository/index.js';

export const settingService = {
  create: async (payload) => settingRepository.create(payload),
  getById: async (id) => {
    const entity = await settingRepository.findById(id);
    if (!entity || entity.isDeleted) throw new AppError('Setting not found', 404);
    return entity;
  },
  list: async (filter, options) => settingRepository.paginate({ ...filter, isDeleted: false }, options),
  update: async (id, payload) => settingRepository.updateById(id, payload),
};

