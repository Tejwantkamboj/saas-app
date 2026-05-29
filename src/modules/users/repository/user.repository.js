import { User } from '../user.model.js';

export const userRepository = {
  create: async (payload) => User.create(payload),
  findById: async (id) => User.findById(id),
  findByEmail: async (email, includePassword = false) => {
    const query = User.findOne({ email: email.toLowerCase(), isDeleted: false });
    return includePassword ? query.select('+password') : query;
  },
  paginate: async (filter, options) => User.paginate(filter, options),
  updateById: async (id, payload) => User.findByIdAndUpdate(id, payload, { new: true, runValidators: true }),
  softDeleteById: async (id) => {
    const user = await User.findById(id);
    if (!user) return null;
    return user.softDelete();
  },
};

