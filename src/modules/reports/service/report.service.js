import { AppError } from '../../../helpers/errors/AppError.js';
import { reportRepository } from '../repository/index.js';

export const reportService = {
  create: async (payload) => reportRepository.create(payload),
  getById: async (id) => {
    const entity = await reportRepository.findById(id);
    if (!entity || entity.isDeleted) throw new AppError('Report not found', 404);
    return entity;
  },
  list: async (filter, options) => reportRepository.paginate({ ...filter, isDeleted: false }, options),
  update: async (id, payload) => reportRepository.updateById(id, payload),
};

