import express from "express";
import { like, getLiked } from "../controllers/user.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/like/:id", authMiddleware, like);
router.get("/liked", authMiddleware, getLiked);

export default router;