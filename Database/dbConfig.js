import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const connectingdatabase = async () => {
  try {
    await mongoose.connect(process.env.mongo_url);
    console.log(" Database connected successfully ");
  } catch (error) {
    console.log(" error connecting Database ", error);
  }
};

export default connectingdatabase;
