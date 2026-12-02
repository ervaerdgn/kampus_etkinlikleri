import "dotenv/config";
import bcrypt from "bcryptjs";
import crypto from "node:crypto";
import mongoose from "mongoose";
import { connectDatabase } from "./config/database.js";
import { Event } from "./models/event-model.js";
import { User } from "./models/user-model.js";
import { seedEvents } from "./data/seed-events.js";

await connectDatabase();
await Event.deleteMany({});
await User.deleteMany({});

const passwordHash = await bcrypt.hash(crypto.randomBytes(16).toString("hex"), 10);
const seedUser = await User.create({
  name: "Seed Kullanıcı",
  email: "seed@ornek.com",
  passwordHash,
});

const created = await Event.insertMany(
  seedEvents.map((e) => ({ ...e, owner: seedUser._id }))
);
console.log(`${created.length} etkinlik eklendi`);
await mongoose.disconnect();