import { AppError } from '../../../helpers/errors/AppError.js';
import { tripRepository } from '../repository/index.js';

export const tripService = {
  create: async (payload) => tripRepository.create(payload),
  getById: async (id) => {
    const entity = await tripRepository.findById(id);
    if (!entity || entity.isDeleted) throw new AppError('Trip not found', 404);
    return entity;
  },
  list: async (filter, options) => tripRepository.paginate({ ...filter, isDeleted: false }, options),
  update: async (id, payload) => tripRepository.updateById(id, payload),
};

