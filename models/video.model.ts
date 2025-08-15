import mongoose, { Types, Document, Schema, Model } from 'mongoose';

// Interface วิดีโอ
export interface IVideo extends Document {
  user: Types.ObjectId;
  title: string;
  description: string;
  video_url: [];
  thumbnail_url: string;
  duration: string;
  visibility: 'public' | 'private' | 'friend';
  tags: string[];
  likes_count: number;
  comments_count: number;
  shares_count: number;
  views_count: number;
  location?: string;
  is_trending: boolean;
  audio_id?: string;
  device_info?: string;
  video_format?: string;
  type?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

// Schema วิดีโอ
const videoSchema: Schema<IVideo> = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true },
    description: { type: String },
    video_url: { type: [], required: true },
    thumbnail_url: { type: String, required: true },
    duration: { type: String, required: true },
    visibility: {
      type: String,
      enum: ['public', 'private', 'friend'],
      default: 'public',
    },
    tags: { type: [String], default: [] },
    likes_count: { type: Number, default: 0 },
    comments_count: { type: Number, default: 0 },
    shares_count: { type: Number, default: 0 },
    views_count: { type: Number, default: 0 },
    location: { type: String },
    is_trending: { type: Boolean, default: false },
    audio_id: { type: String },
    device_info: { type: String },
    video_format: { type: String },
    type: { type: String },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
  }
);


videoSchema.virtual('comments', {
  ref: 'Comment',   
  localField: '_id',     
  foreignField: 'video', 
});

videoSchema.virtual('likes', {
  ref: 'Likes',   
  localField: '_id',     
  foreignField: 'video', 
});

videoSchema.virtual('bookmarks', {
  ref: 'Bookmarks',   
  localField: '_id',     
  foreignField: 'video', 
});

videoSchema.virtual('isLiked', {
  ref: 'Likes',   
  localField: '_id',     
  foreignField: 'video', 
});

videoSchema.virtual('isBooked', {
  ref: 'Bookmarks',   
  localField: '_id',     
  foreignField: 'video', 
});

// สร้าง Model
const Video: Model<IVideo> = mongoose.model<IVideo>('Video', videoSchema);
export default Video;
