import { Report } from '../report.model.js';

export const reportRepository = {
  create: async (payload) => Report.create(payload),
  findById: async (id) => Report.findById(id),
  paginate: async (filter, options) => Report.paginate(filter, options),
  updateById: async (id, payload) => Report.findByIdAndUpdate(id, payload, { new: true, runValidators: true }),
};

