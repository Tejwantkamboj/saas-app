import mongoose from 'mongoose';
import { paginatePlugin, softDeletePlugin, toJSONPlugin } from '../../database/plugins/index.js';

const disputeSchema = new mongoose.Schema(
  {
    name: { type: String, trim: true },
    status: { type: String, default: 'active', index: true },
    metadata: { type: mongoose.Schema.Types.Mixed, default: {} },
  },
  { timestamps: true },
);

disputeSchema.plugin(toJSONPlugin);
disputeSchema.plugin(paginatePlugin);
disputeSchema.plugin(softDeletePlugin);

export const Dispute = mongoose.model('Dispute', disputeSchema);

