import { AppError } from '../../../helpers/errors/AppError.js';
import { analyticRepository } from '../repository/index.js';

export const analyticService = {
  create: async (payload) => analyticRepository.create(payload),
  getById: async (id) => {
    const entity = await analyticRepository.findById(id);
    if (!entity || entity.isDeleted) throw new AppError('Analytic not found', 404);
    return entity;
  },
  list: async (filter, options) => analyticRepository.paginate({ ...filter, isDeleted: false }, options),
  update: async (id, payload) => analyticRepository.updateById(id, payload),
};

