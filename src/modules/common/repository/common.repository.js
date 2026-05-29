import { Common } from '../common.model.js';

export const commonRepository = {
  create: async (payload) => Common.create(payload),
  findById: async (id) => Common.findById(id),
  paginate: async (filter, options) => Common.paginate(filter, options),
  updateById: async (id, payload) => Common.findByIdAndUpdate(id, payload, { new: true, runValidators: true }),
};

