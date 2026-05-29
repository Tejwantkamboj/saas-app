import mongoose from 'mongoose';
import { paginatePlugin, softDeletePlugin, toJSONPlugin } from '../../database/plugins/index.js';

const commonSchema = new mongoose.Schema(
  {
    name: { type: String, trim: true },
    status: { type: String, default: 'active', index: true },
    metadata: { type: mongoose.Schema.Types.Mixed, default: {} },
  },
  { timestamps: true },
);

commonSchema.plugin(toJSONPlugin);
commonSchema.plugin(paginatePlugin);
commonSchema.plugin(softDeletePlugin);

export const Common = mongoose.model('Common', commonSchema);

