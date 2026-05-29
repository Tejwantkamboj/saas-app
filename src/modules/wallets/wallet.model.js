import mongoose from 'mongoose';
import { paginatePlugin, softDeletePlugin, toJSONPlugin } from '../../database/plugins/index.js';

const walletSchema = new mongoose.Schema(
  {
    name: { type: String, trim: true },
    status: { type: String, default: 'active', index: true },
    metadata: { type: mongoose.Schema.Types.Mixed, default: {} },
  },
  { timestamps: true },
);

walletSchema.plugin(toJSONPlugin);
walletSchema.plugin(paginatePlugin);
walletSchema.plugin(softDeletePlugin);

export const Wallet = mongoose.model('Wallet', walletSchema);

