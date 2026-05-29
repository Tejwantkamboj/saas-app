import { Wallet } from '../wallet.model.js';

export const walletRepository = {
  create: async (payload) => Wallet.create(payload),
  findById: async (id) => Wallet.findById(id),
  paginate: async (filter, options) => Wallet.paginate(filter, options),
  updateById: async (id, payload) => Wallet.findByIdAndUpdate(id, payload, { new: true, runValidators: true }),
};

