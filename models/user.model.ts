import mongoose, { Document, Schema, Model } from 'mongoose';

export interface IUser extends Document {
  username: string;
  password: string;
  role: string;
  refreshToken?: string;
  image_url: string;
  description: string
  following: number
  follower: number
  like: number
  name: string

}

const userSchema: Schema<IUser> = new mongoose.Schema({
  username: { type: String, unique: true, required: true },
  password: { type: String, required: true },
  role: { type: String, required: true },
  refreshToken: { type: String },
  image_url: { type: String },
  description: { type: String },
  following: { type: Number, default: 0 },
  follower: { type: Number, default: 0 },
  like: { type: Number, default: 0 },
  name: { type: String },
});

const User: Model<IUser> = mongoose.model<IUser>('User', userSchema);

export default User;
