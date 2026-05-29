import mongoose from 'mongoose';
import { paginatePlugin, softDeletePlugin, toJSONPlugin } from '../../database/plugins/index.js';

const advertisementSchema = new mongoose.Schema(
  {
    name: { type: String, trim: true },
    status: { type: String, default: 'active', index: true },
    metadata: { type: mongoose.Schema.Types.Mixed, default: {} },
  },
  { timestamps: true },
);

advertisementSchema.plugin(toJSONPlugin);
advertisementSchema.plugin(paginatePlugin);
advertisementSchema.plugin(softDeletePlugin);

export const Advertisement = mongoose.model('Advertisement', advertisementSchema);

