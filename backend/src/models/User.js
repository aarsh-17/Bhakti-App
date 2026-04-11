import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  email: { type: String, unique: true, required: true },

  name: String,
  age: Number,
  gender: String,

  isProfileComplete: { type: Boolean, default: false },

  otp: String,
  otpExpiry: Date,
});

export default mongoose.model("User", userSchema);