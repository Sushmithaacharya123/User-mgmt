import mongoose, { Document, Schema } from 'mongoose';

export interface IUser extends Document {
  name: string;
  email: string;
  age: number;
  role: string;
  joined_on: Date;
}

const UserSchema = new Schema<IUser>({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  age: { type: Number, required: true },
  role: { type: String, required: true },
  joined_on: { type: Date, default: Date.now },
});

export default mongoose.model<IUser>('User', UserSchema);
