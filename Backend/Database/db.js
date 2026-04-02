import mongoose from "mongoose";

const connectDB = async () => {
 try {
  await mongoose.connect(`${process.env.MONGO_URL}/ECART`);
  console.log("MongoDB connected successfully");
 } catch (error) {
  console.log("MongoDB connection failed:", error);
 }
}

export default connectDB;