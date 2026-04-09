import mongoose from "mongoose";

const playlistSchema = new mongoose.Schema({
  name: String,
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  bhajans: [{ type: mongoose.Schema.Types.ObjectId, ref: "Bhajan" }],
  isPublic: Boolean
});

export default mongoose.model("Playlist", playlistSchema);