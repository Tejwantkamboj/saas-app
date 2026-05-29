import { Reward } from '../reward.model.js';

export const rewardRepository = {
  create: async (payload) => Reward.create(payload),
  findById: async (id) => Reward.findById(id),
  paginate: async (filter, options) => Reward.paginate(filter, options),
  updateById: async (id, payload) => Reward.findByIdAndUpdate(id, payload, { new: true, runValidators: true }),
};

