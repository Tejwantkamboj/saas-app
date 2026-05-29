import { AppError } from '../../../helpers/errors/AppError.js';
import { notificationRepository } from '../repository/index.js';

export const notificationService = {
  create: async (payload) => notificationRepository.create(payload),
  getById: async (id) => {
    const entity = await notificationRepository.findById(id);
    if (!entity || entity.isDeleted) throw new AppError('Notification not found', 404);
    return entity;
  },
  list: async (filter, options) => notificationRepository.paginate({ ...filter, isDeleted: false }, options),
  update: async (id, payload) => notificationRepository.updateById(id, payload),
};

