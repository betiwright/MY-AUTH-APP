// src/config/db.config.ts
import mongoose from "mongoose";
import dotenv from "dotenv";
import logger from "../middleware/logger";

dotenv.config();

const ConnectDB = async (): Promise<void> => {
  try {
    const DB_URI = process.env.DB_URI;
    if (!DB_URI) {
      throw new Error("❌ DB_URI is missing. Check your .env file.");
    }

    const conn = await mongoose.connect(DB_URI);
    logger.info(` MongoDB connected: ${conn.connection.host}`);
  } catch (error: any) {
    logger.error(`❌ MongoDB connection error: ${error.message}`);
    process.exit(1); // Stop server if DB connection fails
  }
};

export default ConnectDB;
