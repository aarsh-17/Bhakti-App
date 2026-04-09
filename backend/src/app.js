import express from "express";
import cors from "cors";

import authRoutes from "./routes/auth.route.js";
import bhajanRoutes from "./routes/bhajan.route.js";
import userRoutes from "./routes/user.routes.js";
import playlistRoutes from "./routes/playlist.routes.js";
import recommendationRoutes from "./routes/recommendation.route.js";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/bhajans", bhajanRoutes);
app.use("/api/users", userRoutes);
app.use("/api/playlists", playlistRoutes);
app.use("/api/recommendations", recommendationRoutes);

export default app;