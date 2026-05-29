import { AppError } from '../../../helpers/errors/AppError.js';
import { subscriptionRepository } from '../repository/index.js';

export const subscriptionService = {
  create: async (payload) => subscriptionRepository.create(payload),
  getById: async (id) => {
    const entity = await subscriptionRepository.findById(id);
    if (!entity || entity.isDeleted) throw new AppError('Subscription not found', 404);
    return entity;
  },
  list: async (filter, options) => subscriptionRepository.paginate({ ...filter, isDeleted: false }, options),
  update: async (id, payload) => subscriptionRepository.updateById(id, payload),
};

