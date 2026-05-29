import mongoose from 'mongoose';
import { ROLES } from '../../constants/roles.js';
import { auditPlugin, paginatePlugin, softDeletePlugin, toJSONPlugin } from '../../database/plugins/index.js';
import { comparePassword, hashPassword } from '../../utils/crypto.js';

const userSchema = new mongoose.Schema(
  {
    name: { type: String, trim: true, required: true },
    email: { type: String, trim: true, lowercase: true, unique: true, required: true },
    phone: { type: String, trim: true },
    password: { type: String, required: true, select: false },
    role: { type: String, enum: Object.values(ROLES), default: ROLES.CUSTOMER },
    permissions: [{ type: String }],
    avatarUrl: { type: String },
    isEmailVerified: { type: Boolean, default: false },
    isPhoneVerified: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
    lastLoginAt: { type: Date },
  },
  { timestamps: true },
);

userSchema.plugin(toJSONPlugin);
userSchema.plugin(paginatePlugin);
userSchema.plugin(softDeletePlugin);
userSchema.plugin(auditPlugin);

userSchema.pre('save', async function hashUserPassword() {
  if (this.isModified('password')) {
    this.password = await hashPassword(this.password);
  }
});

userSchema.methods.isPasswordMatch = async function isPasswordMatch(password) {
  return comparePassword(password, this.password);
};

export const User = mongoose.model('User', userSchema);

