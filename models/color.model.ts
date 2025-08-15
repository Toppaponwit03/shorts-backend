import mongoose, {Types, Document, Schema, Model} from 'mongoose';
const mongooseDelete = require('mongoose-delete');

export interface IColor extends Document {
  user_id: Types.ObjectId;
  color: string;
}

const schemaColor: Schema<IColor> = new mongoose.Schema({
    user_id: { type: mongoose.Schema.ObjectId, ref: 'User' },
    color: { type: String }
});

schemaColor.plugin(mongooseDelete, {
  deletedAt: true,
  overrideMethods: "all",
});

const Color:Model<IColor> = mongoose.model<IColor>('Color',schemaColor);
export default Color;