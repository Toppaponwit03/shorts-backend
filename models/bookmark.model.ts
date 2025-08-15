import mongoose, { Types, Document, Schema, Model } from 'mongoose';

export interface ISave extends Document {
  user: Types.ObjectId;
  video: Types.ObjectId;
  type: String;
  created_at: Date;
}

const saveSchema: Schema<ISave> = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.ObjectId, ref: 'User', required: true },
    video: { type: mongoose.Schema.ObjectId, ref: 'Video', required: true },
    type: { type: String, required: true },  // video | comment
  },
  { timestamps: true }
);

// saveSchema.index({ user_id: 1, video_id: 1 }, { unique: true });

const Bookmark: Model<ISave> = mongoose.model<ISave>('Bookmarks', saveSchema);
export default Bookmark;
