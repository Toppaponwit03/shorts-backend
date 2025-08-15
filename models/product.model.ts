import mongoose, { Types, Document, Schema, Model } from "mongoose";
const mongooseDelete = require('mongoose-delete');

export interface IProduct extends Document{
  user_id: Types.ObjectId;
  product_thumnail: string;
  product_code: string;
  product_sku: string;
  product_color: string;
  product_size: string;
  product_cost: string;
  product_price: string;
  product_weight: number;
  product_width: number;
  product_length: number;
  product_height: number;
  product_category: string;
  product_quantity: number;
  product_memo: string;
};

const productSchema: Schema<IProduct> = new mongoose.Schema({
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  product_thumnail: { type: String },
  product_code: { type: String, required: true },
  product_sku: { type: String, required: true },
  product_color: { type: String },
  product_size: { type: String },
  product_cost: { type: String },
  product_price: { type: String, required: true },
  product_weight: { type: Number },
  product_width: { type: Number },
  product_length: { type: Number },
  product_height: { type: Number },
  product_category: { type: String },
  product_quantity: { type: Number, required: true },
  product_memo: { type: String },
});
productSchema.plugin(mongooseDelete, {
  deletedAt: true,
  overrideMethods: "all",
});

const Product: Model<IProduct> = mongoose.model<IProduct>('Product', productSchema);
export default Product;
