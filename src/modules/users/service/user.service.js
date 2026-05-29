import { AppError } from '../../../helpers/errors/AppError.js';
import { userRepository } from '../repository/user.repository.js';

export const userService = {
  createUser: async (payload) => {
    const existing = await userRepository.findByEmail(payload.email);
    if (existing) {
      throw new AppError('Email already exists', 409);
    }
    return userRepository.create(payload);
  },
  getUserById: async (id) => {
    const user = await userRepository.findById(id);
    if (!user || user.isDeleted) {
      throw new AppError('User not found', 404);
    }
    return user;
  },
  listUsers: async (filter, options) => userRepository.paginate(filter, options),
  updateUser: async (id, payload) => {
    const user = await userRepository.updateById(id, payload);
    if (!user) throw new AppError('User not found', 404);
    return user;
  },
  deleteUser: async (id) => {
    const user = await userRepository.softDeleteById(id);
    if (!user) throw new AppError('User not found', 404);
    return user;
  },
};

