import { AppError } from '../../../helpers/errors/AppError.js';
import { rewardRepository } from '../repository/index.js';

export const rewardService = {
  create: async (payload) => rewardRepository.create(payload),
  getById: async (id) => {
    const entity = await rewardRepository.findById(id);
    if (!entity || entity.isDeleted) throw new AppError('Reward not found', 404);
    return entity;
  },
  list: async (filter, options) => rewardRepository.paginate({ ...filter, isDeleted: false }, options),
  update: async (id, payload) => rewardRepository.updateById(id, payload),
};

