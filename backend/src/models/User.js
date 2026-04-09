import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  favoriteDeity: String,
  likedBhajans: [{ type: mongoose.Schema.Types.ObjectId, ref: "Bhajan" }],
  history: [{ type: mongoose.Schema.Types.ObjectId, ref: "Bhajan" }],
  streak: { type: Number, default: 0 }
});

export default mongoose.model("User", userSchema);