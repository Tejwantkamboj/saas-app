import mongoose from 'mongoose';
import { paginatePlugin, softDeletePlugin, toJSONPlugin } from '../../database/plugins/index.js';

const rewardSchema = new mongoose.Schema(
  {
    name: { type: String, trim: true },
    status: { type: String, default: 'active', index: true },
    metadata: { type: mongoose.Schema.Types.Mixed, default: {} },
  },
  { timestamps: true },
);

rewardSchema.plugin(toJSONPlugin);
rewardSchema.plugin(paginatePlugin);
rewardSchema.plugin(softDeletePlugin);

export const Reward = mongoose.model('Reward', rewardSchema);

