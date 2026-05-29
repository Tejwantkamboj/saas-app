import { AppError } from '../../../helpers/errors/AppError.js';
import { advertisementRepository } from '../repository/index.js';

export const advertisementService = {
  create: async (payload) => advertisementRepository.create(payload),
  getById: async (id) => {
    const entity = await advertisementRepository.findById(id);
    if (!entity || entity.isDeleted) throw new AppError('Advertisement not found', 404);
    return entity;
  },
  list: async (filter, options) => advertisementRepository.paginate({ ...filter, isDeleted: false }, options),
  update: async (id, payload) => advertisementRepository.updateById(id, payload),
};

