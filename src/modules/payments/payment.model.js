import mongoose from 'mongoose';
import { paginatePlugin, softDeletePlugin, toJSONPlugin } from '../../database/plugins/index.js';

const paymentSchema = new mongoose.Schema(
  {
    name: { type: String, trim: true },
    status: { type: String, default: 'active', index: true },
    metadata: { type: mongoose.Schema.Types.Mixed, default: {} },
  },
  { timestamps: true },
);

paymentSchema.plugin(toJSONPlugin);
paymentSchema.plugin(paginatePlugin);
paymentSchema.plugin(softDeletePlugin);

export const Payment = mongoose.model('Payment', paymentSchema);

