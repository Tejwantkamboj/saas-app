import mongoose from 'mongoose';
import { paginatePlugin, softDeletePlugin, toJSONPlugin } from '../../database/plugins/index.js';

const settingSchema = new mongoose.Schema(
  {
    name: { type: String, trim: true },
    status: { type: String, default: 'active', index: true },
    metadata: { type: mongoose.Schema.Types.Mixed, default: {} },
  },
  { timestamps: true },
);

settingSchema.plugin(toJSONPlugin);
settingSchema.plugin(paginatePlugin);
settingSchema.plugin(softDeletePlugin);

export const Setting = mongoose.model('Setting', settingSchema);

