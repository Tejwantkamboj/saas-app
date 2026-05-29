import { Profile } from '../profile.model.js';

export const profileRepository = {
  create: async (payload) => Profile.create(payload),
  findById: async (id) => Profile.findById(id),
  paginate: async (filter, options) => Profile.paginate(filter, options),
  updateById: async (id, payload) => Profile.findByIdAndUpdate(id, payload, { new: true, runValidators: true }),
};

