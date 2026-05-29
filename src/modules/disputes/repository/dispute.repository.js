import { Dispute } from '../dispute.model.js';

export const disputeRepository = {
  create: async (payload) => Dispute.create(payload),
  findById: async (id) => Dispute.findById(id),
  paginate: async (filter, options) => Dispute.paginate(filter, options),
  updateById: async (id, payload) => Dispute.findByIdAndUpdate(id, payload, { new: true, runValidators: true }),
};

