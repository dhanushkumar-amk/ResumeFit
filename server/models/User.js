import mongoose from 'mongoose';
import bcrypt from 'bcrypt';

const UserSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    credits: { type: Number, default: 2 },
    plan: { type: String, enum: ['free', 'monthly', 'lifetime'], default: 'free' },
    planExpiresAt: { type: Date, default: null },
    paymentHistory: [
      {
        orderId: String,
        paymentId: String,
        plan: String,
        amount: Number,
        status: String,
        createdAt: { type: Date, default: Date.now },
      },
    ],
    resetOtp: { type: String, default: null },
    resetOtpExpires: { type: Date, default: null },
    isEmailVerified: { type: Boolean, default: false },
    emailVerifyOtp: { type: String, default: null },
    emailVerifyOtpExpires: { type: Date, default: null },
  },
  { timestamps: true }
);

UserSchema.methods.comparePassword = function (password) {
  return bcrypt.compareSync(password, this.password);
};

const User = mongoose.model('User', UserSchema);

export default User;
