import { Support } from '../support.model.js';

export const supportRepository = {
  create: async (payload) => Support.create(payload),
  findById: async (id) => Support.findById(id),
  paginate: async (filter, options) => Support.paginate(filter, options),
  updateById: async (id, payload) => Support.findByIdAndUpdate(id, payload, { new: true, runValidators: true }),
};

