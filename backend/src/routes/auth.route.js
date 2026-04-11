import express from "express";
import { register, login } from "../controllers/auth.controller.js";
import { checkUser, createUser } from "../controllers/auth.controller.js";
import { verifyFirebaseToken } from "../middleware/auth.middleware.js";
import { sendOTP, verifyOTP, completeProfile } from "../controllers/auth.controller.js";
import { protect } from "../middleware/auth.middleware.js";
const router = express.Router();

// router.post("/register", register);
// router.post("/login", login);

// router.get("/check-user", verifyFirebaseToken, checkUser);
// router.post("/create-user", verifyFirebaseToken, createUser);

router.post("/send-otp", sendOTP);
router.post("/verify-otp", verifyOTP);
router.post("/complete-profile", protect, completeProfile);

export default router;