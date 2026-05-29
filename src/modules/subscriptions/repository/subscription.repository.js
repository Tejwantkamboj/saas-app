import { Subscription } from '../subscription.model.js';

export const subscriptionRepository = {
  create: async (payload) => Subscription.create(payload),
  findById: async (id) => Subscription.findById(id),
  paginate: async (filter, options) => Subscription.paginate(filter, options),
  updateById: async (id, payload) => Subscription.findByIdAndUpdate(id, payload, { new: true, runValidators: true }),
};

