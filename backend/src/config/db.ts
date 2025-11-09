require('dotenv').config();
import mongoose from 'mongoose';

export const connectDB = async () => {
  console.log()
  try {
    if (!process.env.MONGO_URI) {
    throw new Error('MONGO_URI is not defined in .env file');
  }
    const client = await mongoose.connect(process.env.MONGO_URI as string);
    console.log('MongoDB connected');
    return client;
    
  } catch (error) {
    console.error('MongoDB connection failed:', error);
    process.exit(1);
  }
};
