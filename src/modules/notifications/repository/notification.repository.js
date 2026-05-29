import { Notification } from '../notification.model.js';

export const notificationRepository = {
  create: async (payload) => Notification.create(payload),
  findById: async (id) => Notification.findById(id),
  paginate: async (filter, options) => Notification.paginate(filter, options),
  updateById: async (id, payload) => Notification.findByIdAndUpdate(id, payload, { new: true, runValidators: true }),
};

