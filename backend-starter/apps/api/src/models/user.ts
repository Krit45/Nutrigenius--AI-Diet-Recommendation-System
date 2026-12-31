import { Schema, model } from 'mongoose';

const userSchema = new Schema({
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  passwordHash: { type: String, required: true, select: false },
  roles: { type: [String], enum: ['user', 'content_admin', 'support_admin', 'super_admin'], default: ['user'] },
  status: { type: String, enum: ['active', 'suspended', 'deletion_pending'], default: 'active' },
  emailVerifiedAt: Date,
  refreshTokenHash: { type: String, select: false },
}, { timestamps: true });

export const User = model('User', userSchema);
