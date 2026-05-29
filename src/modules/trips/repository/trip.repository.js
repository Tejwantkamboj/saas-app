import { Trip } from '../trip.model.js';

export const tripRepository = {
  create: async (payload) => Trip.create(payload),
  findById: async (id) => Trip.findById(id),
  paginate: async (filter, options) => Trip.paginate(filter, options),
  updateById: async (id, payload) => Trip.findByIdAndUpdate(id, payload, { new: true, runValidators: true }),
};

