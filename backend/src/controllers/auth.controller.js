import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { sendEmail } from "../utils/mailer.js";

export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: "User already exists" });
    }

    // Hash password
    const hash = await bcrypt.hash(password, 10);

    // Create user
    const user = await User.create({
      name,
      email,
      password: hash,
    });

    // Send safe response
    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const login = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) return res.status(400).json({ msg: "User not found" });

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return res.status(400).json({ msg: "Wrong password" });

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

  res.json({ token });
};


// check if user exists
export const checkUser = async (req, res) => {
  const phone = req.user.phone_number;

  const user = await User.findOne({ phone });

  res.json({
    exists: !!user,
    user,
  });
};

// create profile
export const createUser = async (req, res) => {
  const phone = req.user.phone_number;
  const { name, age, gender } = req.body;

  const user = await User.create({
    phone,
    name,
    age,
    gender,
  });

  res.json(user);
};




export const sendOTP = async (req, res) => {
  const { email } = req.body;

  let user = await User.findOne({ email });

  if (!user) {
    user = await User.create({ email });
  }

  const otp = Math.floor(100000 + Math.random() * 900000).toString();

  user.otp = otp;
  user.otpExpiry = Date.now() + 5 * 60 * 1000;

  await user.save();

  await sendEmail(email, otp);

  res.json({ message: "OTP sent to email" });
};

export const verifyOTP = async (req, res) => {
  const { email, otp } = req.body;

  const user = await User.findOne({ email });

  if (!user) return res.status(400).json({ message: "User not found" });

  if (user.otp !== otp)
    return res.status(400).json({ message: "Invalid OTP" });

  if (user.otpExpiry < Date.now())
    return res.status(400).json({ message: "OTP expired" });

  user.otp = null;
  user.otpExpiry = null;

  await user.save();

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

  res.json({
    token,
    isNewUser: !user.isProfileComplete,
  });
};


export const completeProfile = async (req, res) => {
  const { name, age, gender } = req.body;

  const user = await User.findById(req.user.id);

  user.name = name;
  user.age = age;
  user.gender = gender;
  user.isProfileComplete = true;

  await user.save();

  res.json({ message: "Profile completed" });
};