import mongoose, { Types, Document, Schema, Model } from "mongoose";
const mongooseDelete = require('mongoose-delete');

export interface ICustomer extends Document {
    user_id: Types.ObjectId;
    platform: string;
    name: string;
    phone: string;
    memo: string;
    is_blacklist: string;
    user_branch: string;
    user_insert: Types.ObjectId;
};

const customerSchema: Schema<ICustomer> = new mongoose.Schema({
    user_id: { type: mongoose.Schema.ObjectId, ref: "User" },
    platform: { type: String },
    name: { type: String },
    phone: { type: String },
    memo: { type: String },
    is_blacklist: { type: String },
    user_branch: { type: String },
    user_insert: { type: mongoose.Schema.ObjectId, ref: "User" },
});
customerSchema.plugin(mongooseDelete, {
  deletedAt: true,
  overrideMethods: "all",
});

const Customer: Model<ICustomer> = mongoose.model<ICustomer>('Customer', customerSchema);
export default Customer;