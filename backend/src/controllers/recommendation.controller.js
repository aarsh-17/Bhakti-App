import Bhajan from "../models/Bhajan.js";
import User from "../models/User.js";

export const getRecommendations = async (req, res) => {
  const user = await User.findById(req.user.id);

  let query = {};

  if (user.favoriteDeity) {
    query.deity = user.favoriteDeity;
  }

  const songs = await Bhajan.find(query).limit(10);

  res.json(songs);
};