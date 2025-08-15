import mongoose, { Types, Document, Schema, Model } from 'mongoose';

export interface ILike extends Document {
  user: Types.ObjectId;
  video: Types.ObjectId;
  comment: Types.ObjectId;
  type: String;
  created_at: Date;
}

const likeSchema: Schema<ILike> = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.ObjectId, ref: 'User', required: true },
    video: { type: mongoose.Schema.ObjectId, ref: 'Video', required: true },
    comment: { type: mongoose.Schema.ObjectId, ref: 'Comment'},
    type: { type: String, required: true }, 
  },
  { timestamps: true }
);

// likeSchema.index({ user_id: 1, video_id: 1 }, { unique: true });

const Like: Model<ILike> = mongoose.model<ILike>('Likes', likeSchema);
export default Like;
