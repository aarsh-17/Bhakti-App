import mongoose from "mongoose";

const bhajanSchema = new mongoose.Schema({
  title: String,
  artist: String,
  deity: String,
  mood: String,
  language: String,
  duration: Number,
  audioUrl: String,
  playCount: { type: Number, default: 0 }
});

export default mongoose.model("Bhajan", bhajanSchema);