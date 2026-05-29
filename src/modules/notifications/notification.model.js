import mongoose from 'mongoose';
import { paginatePlugin, softDeletePlugin, toJSONPlugin } from '../../database/plugins/index.js';

const notificationSchema = new mongoose.Schema(
  {
    name: { type: String, trim: true },
    status: { type: String, default: 'active', index: true },
    metadata: { type: mongoose.Schema.Types.Mixed, default: {} },
  },
  { timestamps: true },
);

notificationSchema.plugin(toJSONPlugin);
notificationSchema.plugin(paginatePlugin);
notificationSchema.plugin(softDeletePlugin);

export const Notification = mongoose.model('Notification', notificationSchema);

