

import mongoose,{ Types, Document, Schema, Model } from "mongoose";
const mongooseDelete = require('mongoose-delete');

export interface ISize extends Document {
    user_id: Types.ObjectId;
    size: string;
};

const sizeSchema: Schema<ISize> = new mongoose.Schema({
    user_id : { type: mongoose.Schema.ObjectId, ref: 'User' },
    size : {type: String}
})

sizeSchema.plugin(mongooseDelete,{
    deletedAt: true,
    overrideMethods : "all"
});

const Size: Model<ISize> = mongoose.model<ISize>('Size', sizeSchema);
export default Size;