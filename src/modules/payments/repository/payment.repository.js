import { Payment } from '../payment.model.js';

export const paymentRepository = {
  create: async (payload) => Payment.create(payload),
  findById: async (id) => Payment.findById(id),
  paginate: async (filter, options) => Payment.paginate(filter, options),
  updateById: async (id, payload) => Payment.findByIdAndUpdate(id, payload, { new: true, runValidators: true }),
};

