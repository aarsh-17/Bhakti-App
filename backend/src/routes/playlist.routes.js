import express from "express";
import { create, addSong, getUserPlaylists } from "../controllers/playlist.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/", authMiddleware, create);
router.post("/:id/add", authMiddleware, addSong);
router.get("/", authMiddleware, getUserPlaylists);

export default router;