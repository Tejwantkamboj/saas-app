import mongoose from 'mongoose';
import { paginatePlugin, softDeletePlugin, toJSONPlugin } from '../../database/plugins/index.js';

const analyticSchema = new mongoose.Schema(
  {
    name: { type: String, trim: true },
    status: { type: String, default: 'active', index: true },
    metadata: { type: mongoose.Schema.Types.Mixed, default: {} },
  },
  { timestamps: true },
);

analyticSchema.plugin(toJSONPlugin);
analyticSchema.plugin(paginatePlugin);
analyticSchema.plugin(softDeletePlugin);

export const Analytic = mongoose.model('Analytic', analyticSchema);

