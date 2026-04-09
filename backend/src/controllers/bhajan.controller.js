import Bhajan from "../models/Bhajan.js";
import path from "path";
import fs from "fs";

export const getAll = async (req, res) => {
  const songs = await Bhajan.find();
  res.json(songs);
};

export const upload = async (req, res) => {
  const { title, artist, deity, mood } = req.body;

  const file = req.file.filename;

  const bhajan = await Bhajan.create({
    title,
    artist,
    deity,
    mood,
    audioUrl: file
  });

  res.json(bhajan);
};

export const stream = async (req, res) => {
  const bhajan = await Bhajan.findById(req.params.id);

  if (!bhajan) {
    return res.status(404).json({ message: "Bhajan not found" });
  }

  // increase play count
  bhajan.playCount++;
  await bhajan.save();

  // redirect to S3 file
  res.redirect(bhajan.audioUrl);
};

export const getBhajanById = async (req, res) => {
  const bhajan = await Bhajan.findById(req.params.id);

  if (!bhajan) {
    return res.status(404).json({ message: "Bhajan not found" });
  }

  res.json(bhajan);
};

export const incrementPlayCount = async (req, res) => {
  const bhajan = await Bhajan.findById(req.params.id);

  if (!bhajan) {
    return res.status(404).json({ message: "Bhajan not found" });
  }

  bhajan.playCount += 1;
  await bhajan.save();

  res.json({ message: "Play count updated" });
};