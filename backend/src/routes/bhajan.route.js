import express from "express";
import multer from "multer";
import { getAll, upload, stream, getBhajanById , incrementPlayCount} from "../controllers/bhajan.controller.js";

const router = express.Router();
const uploadMiddleware = multer({ dest: "uploads/" });

router.get("/", getAll);
router.post("/upload", uploadMiddleware.single("audio"), upload);
router.get("/stream/:id", stream);
router.get("/:id", getBhajanById);
router.post("/:id/play", incrementPlayCount);

export default router;