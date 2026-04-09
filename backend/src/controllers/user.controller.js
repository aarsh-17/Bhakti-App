import User from "../models/User.js";

export const like = async (req, res) => {
  const user = await User.findById(req.user.id);

  user.likedBhajans.push(req.params.id);
  await user.save();

  res.json(user);
};

export const getLiked = async (req, res) => {
  const user = await User.findById(req.user.id).populate("likedBhajans");
  res.json(user.likedBhajans);
};