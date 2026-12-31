import { Schema, model } from 'mongoose';

const planSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  title: { type: String, required: true, maxlength: 120 },
  status: { type: String, enum: ['draft', 'active', 'archived'], default: 'draft' },
  profileSnapshot: { type: Schema.Types.Mixed, required: true },
  targets: { type: Schema.Types.Mixed, required: true },
  days: { type: Schema.Types.Mixed, required: true },
  generatedBy: { type: String, enum: ['system', 'ai-assisted', 'manual'], default: 'system' },
  engineVersion: { type: String, default: 'mifflin-st-jeor-v1' },
}, { timestamps: true });
planSchema.index({ userId: 1, createdAt: -1 });

export const Plan = model('Plan', planSchema);
