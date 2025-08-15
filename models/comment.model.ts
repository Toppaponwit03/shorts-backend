import mongoose, { Types, Document, Schema, Model } from 'mongoose';
const mongooseDelete = require('mongoose-delete');


export interface IComment extends Document {
  user: Types.ObjectId;
  video: Types.ObjectId;
  username: string;
  text: string;
  created_at: Date;
}

const commentSchema: Schema<IComment> = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.ObjectId, ref: 'User', required: true },
    video: { type: mongoose.Schema.ObjectId, ref: 'Video', required: true },
    username: { type: String, required: true },
    text: { type: String, required: true },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
  }
  
);

commentSchema.virtual('likes', {
  ref: 'Likes',   
  localField: '_id',     
  foreignField: 'comment', 
});


commentSchema.virtual('isLiked', {
  ref: 'Likes',   
  localField: '_id',     
  foreignField: 'comment', 
});

// commentSchema.virtual('bookmarks', {
//   ref: 'Bookmarks',   
//   localField: '_id',     
//   foreignField: 'comment', 
// });

// commentSchema.virtual('isBooked', {
//   ref: 'Bookmarks',   
//   localField: '_id',     
//   foreignField: 'comment', 
// });

commentSchema.virtual('commentReplys', {
  ref: 'CommentReplys',   
  localField: '_id',     
  foreignField: 'comment_root', 
});

commentSchema.plugin(mongooseDelete,{
    deletedAt: true,
    overrideMethods : "all"
});

const Comment: Model<IComment> = mongoose.model<IComment>('Comment', commentSchema);
export default Comment;
