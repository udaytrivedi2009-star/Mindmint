
import mongoose from "mongoose";

export const connectDB = async (
  mongoURI: string
): Promise<void> => {
  try {
    if (!mongoURI) {
      throw new Error("MongoDB URI is missing");
    }

    await mongoose.connect(mongoURI);

    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error("MongoDB connection failed:", error);
    throw error;
  }
};
