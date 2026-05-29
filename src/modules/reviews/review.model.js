import mongoose from 'mongoose';
import { paginatePlugin, softDeletePlugin, toJSONPlugin } from '../../database/plugins/index.js';

const reviewSchema = new mongoose.Schema(
  {
    name: { type: String, trim: true },
    status: { type: String, default: 'active', index: true },
    metadata: { type: mongoose.Schema.Types.Mixed, default: {} },
  },
  { timestamps: true },
);

reviewSchema.plugin(toJSONPlugin);
reviewSchema.plugin(paginatePlugin);
reviewSchema.plugin(softDeletePlugin);

export const Review = mongoose.model('Review', reviewSchema);

