import mongoose,{ Types, Document, Schema, Model } from "mongoose";
const mongooseDelete = require('mongoose-delete');

export interface IOrderDetail extends Document {
    order_id: Types.ObjectId;
    user_id: Types.ObjectId;
    cus_platform: string;
    cus_platform_id: string;
    cus_platform_name: string;
    product_id: Types.ObjectId;
    product_qty: number;
    product_thumnail: string;
    product_name: string;
    product_cost: number;
    product_price: number;
    product_weight: number;
    product_width: number;
    product_length: number;
    product_height: number;
};

const orderDetailSchema: Schema<IOrderDetail> = new mongoose.Schema({
    order_id: {type: mongoose.Schema.ObjectId, ref: "Order"},
    user_id: {type: mongoose.Schema.ObjectId, ref: "User"},
    cus_platform: { type: String },
    cus_platform_id: { type: String },
    cus_platform_name: { type: String },
    product_id: { type: mongoose.Schema.ObjectId, ref: "Product" },
    product_qty: { type: Number },
    product_thumnail: { type: String },
    product_name: { type: String },
    product_cost: { type: Number },
    product_price: { type: Number },
    product_weight: { type: Number },
    product_width: { type: Number },
    product_length: { type: Number },
    product_height: { type: Number },
});
orderDetailSchema.plugin(mongooseDelete, {
  deletedAt: true,
  overrideMethods: "all",
});

const OrderDetail: Model<IOrderDetail> = mongoose.model<IOrderDetail>('Orderdetail',orderDetailSchema);
export default OrderDetail;