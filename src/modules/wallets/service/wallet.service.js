import { AppError } from '../../../helpers/errors/AppError.js';
import { walletRepository } from '../repository/index.js';

export const walletService = {
  create: async (payload) => walletRepository.create(payload),
  getById: async (id) => {
    const entity = await walletRepository.findById(id);
    if (!entity || entity.isDeleted) throw new AppError('Wallet not found', 404);
    return entity;
  },
  list: async (filter, options) => walletRepository.paginate({ ...filter, isDeleted: false }, options),
  update: async (id, payload) => walletRepository.updateById(id, payload),
};

