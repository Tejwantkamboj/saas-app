import { Advertisement } from '../advertisement.model.js';

export const advertisementRepository = {
  create: async (payload) => Advertisement.create(payload),
  findById: async (id) => Advertisement.findById(id),
  paginate: async (filter, options) => Advertisement.paginate(filter, options),
  updateById: async (id, payload) => Advertisement.findByIdAndUpdate(id, payload, { new: true, runValidators: true }),
};

