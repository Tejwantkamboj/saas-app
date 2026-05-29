import mongoose from 'mongoose';
import { paginatePlugin, softDeletePlugin, toJSONPlugin } from '../../database/plugins/index.js';

const supportSchema = new mongoose.Schema(
  {
    name: { type: String, trim: true },
    status: { type: String, default: 'active', index: true },
    metadata: { type: mongoose.Schema.Types.Mixed, default: {} },
  },
  { timestamps: true },
);

supportSchema.plugin(toJSONPlugin);
supportSchema.plugin(paginatePlugin);
supportSchema.plugin(softDeletePlugin);

export const Support = mongoose.model('Support', supportSchema);

