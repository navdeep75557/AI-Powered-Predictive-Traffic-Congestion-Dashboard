import mongoose from "mongoose";

let mongoReady = false;

export const connectDatabase = async () => {
  if (!process.env.MONGODB_URI) {
    return { connected: false, mode: "memory" };
  }

  try {
    await mongoose.connect(process.env.MONGODB_URI);
    mongoReady = true;
    return { connected: true, mode: "mongodb" };
  } catch (error) {
    console.warn("MongoDB connection failed, falling back to memory mode.");
    console.warn(error.message);
    mongoReady = false;
    return { connected: false, mode: "memory" };
  }
};

export const isMongoReady = () => mongoReady;
