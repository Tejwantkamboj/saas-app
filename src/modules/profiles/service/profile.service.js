import { AppError } from '../../../helpers/errors/AppError.js';
import { profileRepository } from '../repository/index.js';

export const profileService = {
  create: async (payload) => profileRepository.create(payload),
  getById: async (id) => {
    const entity = await profileRepository.findById(id);
    if (!entity || entity.isDeleted) throw new AppError('Profile not found', 404);
    return entity;
  },
  list: async (filter, options) => profileRepository.paginate({ ...filter, isDeleted: false }, options),
  update: async (id, payload) => profileRepository.updateById(id, payload),
};

