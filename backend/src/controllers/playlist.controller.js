import Playlist from "../models/Playlist.js";

export const create = async (req, res) => {
  const playlist = await Playlist.create({
    name: req.body.name,
    user: req.user.id,
    isPublic: false
  });

  res.json(playlist);
};

export const addSong = async (req, res) => {
  const playlist = await Playlist.findById(req.params.id);

  playlist.bhajans.push(req.body.bhajanId);
  await playlist.save();

  res.json(playlist);
};

export const getUserPlaylists = async (req, res) => {
  const playlists = await Playlist.find({ user: req.user.id }).populate("bhajans", "title artist audioUrl");
  
  res.json(playlists);
};