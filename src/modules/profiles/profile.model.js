import mongoose from 'mongoose';
import { paginatePlugin, softDeletePlugin, toJSONPlugin } from '../../database/plugins/index.js';

const profileSchema = new mongoose.Schema(
  {
    name: { type: String, trim: true },
    status: { type: String, default: 'active', index: true },
    metadata: { type: mongoose.Schema.Types.Mixed, default: {} },
  },
  { timestamps: true },
);

profileSchema.plugin(toJSONPlugin);
profileSchema.plugin(paginatePlugin);
profileSchema.plugin(softDeletePlugin);

export const Profile = mongoose.model('Profile', profileSchema);

