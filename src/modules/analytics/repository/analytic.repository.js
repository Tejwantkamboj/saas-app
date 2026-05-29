import { Analytic } from '../analytic.model.js';

export const analyticRepository = {
  create: async (payload) => Analytic.create(payload),
  findById: async (id) => Analytic.findById(id),
  paginate: async (filter, options) => Analytic.paginate(filter, options),
  updateById: async (id, payload) => Analytic.findByIdAndUpdate(id, payload, { new: true, runValidators: true }),
};

