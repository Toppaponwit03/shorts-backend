import mongoose, { Types, Document, Schema, Model } from 'mongoose';
const mongooseDelete = require('mongoose-delete');


export interface IComment extends Document {
  comment_root: Types.ObjectId;
  user: Types.ObjectId;
  video: Types.ObjectId;
  username: string;
  text: string;
  created_at: Date;
}

const commentReply: Schema<IComment> = new mongoose.Schema(
  {
    comment_root: { type: mongoose.Schema.ObjectId, ref: 'Comment', required: true },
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



commentReply.virtual('likes', {
  ref: 'Likes',   
  localField: '_id',     
  foreignField: 'comment', 
});


commentReply.virtual('isLiked', {
  ref: 'Likes',   
  localField: '_id',     
  foreignField: 'comment', 
});

commentReply.plugin(mongooseDelete,{
    deletedAt: true,
    overrideMethods : "all"
});

const Comment: Model<IComment> = mongoose.model<IComment>('CommentReplys', commentReply);
export default Comment;
