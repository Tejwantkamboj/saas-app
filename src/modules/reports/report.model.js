import mongoose from 'mongoose';
import { paginatePlugin, softDeletePlugin, toJSONPlugin } from '../../database/plugins/index.js';

const reportSchema = new mongoose.Schema(
  {
    name: { type: String, trim: true },
    status: { type: String, default: 'active', index: true },
    metadata: { type: mongoose.Schema.Types.Mixed, default: {} },
  },
  { timestamps: true },
);

reportSchema.plugin(toJSONPlugin);
reportSchema.plugin(paginatePlugin);
reportSchema.plugin(softDeletePlugin);

export const Report = mongoose.model('Report', reportSchema);

