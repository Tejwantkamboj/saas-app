import mongoose from 'mongoose';
import { paginatePlugin, softDeletePlugin, toJSONPlugin } from '../../database/plugins/index.js';

const subscriptionSchema = new mongoose.Schema(
  {
    name: { type: String, trim: true },
    status: { type: String, default: 'active', index: true },
    metadata: { type: mongoose.Schema.Types.Mixed, default: {} },
  },
  { timestamps: true },
);

subscriptionSchema.plugin(toJSONPlugin);
subscriptionSchema.plugin(paginatePlugin);
subscriptionSchema.plugin(softDeletePlugin);

export const Subscription = mongoose.model('Subscription', subscriptionSchema);

