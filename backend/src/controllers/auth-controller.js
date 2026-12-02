import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { User } from "../models/user-model.js";

function error(res, status, message) {
  return res.status(status).json({ error: { message } });
}


export async function register(req, res, next) {
  try {
    const { name, email, password } = req.body ?? {};
    if (!name || !email || !password) {
      return error(res, 400, "name, email and password are required");
    }
    if (typeof name !== "string" || typeof email !== "string"
      || typeof password !== "string") {
      return error(res, 400, "name, email and password must be text");
    }
    if (password.length < 6) {
      return error(res, 400, "Password must be at least 6 characters");
    }
    const exists = await User.findOne({ email: email.toLowerCase().trim() });
    if (exists) {
      return error(res, 409, "Email already registered");
    }
    const passwordHash = await bcrypt.hash(password, 10); // await şart
    const user = await User.create({ name, email, passwordHash });
    res.status(201).json(user);
  } catch (err) {
    if (err.code === 11000) return error(res, 409, "Email already registered");
    if (err.name === "ValidationError") return error(res, 400, err.message);
    next(err);
  }
}

export async function login(req, res, next) {
  try {
    const { email, password } = req.body ?? {};
    if (typeof email !== "string" || typeof password !== "string"
      || !email || !password) {
      return error(res, 400, "email and password are required");
    }
    const user = await User.findOne({ email: email.toLowerCase().trim() });
    if (!user) {
      return error(res, 401, "Invalid email or password");
    }
    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) {
      return error(res, 401, "Invalid email or password");
    }
    const token = jwt.sign(
      { sub: user._id.toString() },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );
    res.json({ token, user });
  } catch (err) {
    next(err);
  }
}

export async function me(req, res, next) {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return error(res, 401, "User no longer exists");
    }
    res.json(user);
  } catch (err) {
    next(err);
  }
}