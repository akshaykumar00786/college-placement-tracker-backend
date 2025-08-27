import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "./models/user.model.js";
import Placement from "./models/placement.model.js";
import { connectDB } from "./config/db.js";

dotenv.config();
connectDB(process.env.MONGODB_URI);

const seedData = async () => {
  try {
    await User.deleteMany();
    await Placement.deleteMany();

    const admin = await User.create({
      name: "Admin",
      email: "admin@college.com",
      password: "admin1994",
      role: "admin",
    });

    console.log("Admin user created:", admin.email);
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedData();
