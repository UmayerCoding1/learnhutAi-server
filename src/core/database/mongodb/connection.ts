import { envs } from "@/config";
import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    await mongoose.connect(envs.databaseUrl);
    console.log("✅ MongoDB connected successfully");
  } catch (error) {
    console.error("❌ MongoDB connection error:", error);
    process.exit(1);
  }
};
