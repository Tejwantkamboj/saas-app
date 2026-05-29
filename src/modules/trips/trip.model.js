import mongoose from 'mongoose';
import { paginatePlugin, softDeletePlugin, toJSONPlugin } from '../../database/plugins/index.js';

const tripSchema = new mongoose.Schema(
  {
    name: { type: String, trim: true },
    status: { type: String, default: 'active', index: true },
    metadata: { type: mongoose.Schema.Types.Mixed, default: {} },
  },
  { timestamps: true },
);

tripSchema.plugin(toJSONPlugin);
tripSchema.plugin(paginatePlugin);
tripSchema.plugin(softDeletePlugin);

export const Trip = mongoose.model('Trip', tripSchema);

