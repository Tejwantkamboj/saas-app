import { Setting } from '../setting.model.js';

export const settingRepository = {
  create: async (payload) => Setting.create(payload),
  findById: async (id) => Setting.findById(id),
  paginate: async (filter, options) => Setting.paginate(filter, options),
  updateById: async (id, payload) => Setting.findByIdAndUpdate(id, payload, { new: true, runValidators: true }),
};

