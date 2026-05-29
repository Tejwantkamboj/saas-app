import { AppError } from '../../../helpers/errors/AppError.js';
import { disputeRepository } from '../repository/index.js';

export const disputeService = {
  create: async (payload) => disputeRepository.create(payload),
  getById: async (id) => {
    const entity = await disputeRepository.findById(id);
    if (!entity || entity.isDeleted) throw new AppError('Dispute not found', 404);
    return entity;
  },
  list: async (filter, options) => disputeRepository.paginate({ ...filter, isDeleted: false }, options),
  update: async (id, payload) => disputeRepository.updateById(id, payload),
};

