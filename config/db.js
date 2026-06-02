import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    console.log("MONGO URI:", process.env.MONGO_URI);

    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected 🍕");
  } catch (err) {
    console.log(err);
    process.exit(1);
  }
};