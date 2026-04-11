import jwt from "jsonwebtoken";
import admin from "../firebaseAdmin.js";
const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization;

  if (!token) return res.status(401).json({ msg: "No token" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch {
    res.status(401).json({ msg: "Invalid token" });
  }
};

export default authMiddleware;

export const protect = (req, res, next) => {
  try {
    // Get token from header
    const authHeader = req.headers.authorization;
    console.log(authHeader);
    

    if (!authHeader) {
      console.log("Yes");
      
      return res.status(401).json({ message: "No token provided" });
    }

    const token = authHeader;

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach user id to request
    req.user = {
      id: decoded.id,
    };

    next();
  } catch (err) {
    console.error(err);
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};

export const verifyFirebaseToken = async (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) return res.status(401).json({ message: "No token" });

  try {
    const decoded = await admin.auth().verifyIdToken(token);
    req.user = decoded; // contains phone_number
    next();
  } catch {
    res.status(401).json({ message: "Invalid token" });
  }
};