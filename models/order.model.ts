import mongoose,{ Types, Document, Schema, Model } from 'mongoose';
const mongooseDelete = require('mongoose-delete');

export interface IOrder extends Document {
    user_id: Types.ObjectId;
    order_number: string;
    courier_id: string;
    courier_name: string;
    order_track_no: string;
    cus_platform: string;
    cus_platform_id: string;
    cus_platform_name: string;
    sender_name: string;
    sender_phone: string;
    sender_address: string;
    sender_tumbon: string;
    sender_district: string;
    sender_province: string;
    sender_postcode: string;
    sender_memo: string;
    received_name: string;
    received_phone: string;
    received_address: string;
    received_tumbon: string;
    received_district: string;
    received_province: string;
    received_postcode: string;
    received_memo: string;
    type_product: string;
    select_courters: string;
    is_cod: string;
    couriers_memo: string;
    total: string;
    discount: string;
    shipping_price: string;
    total_amount: string;
    bank: {type: String},
    date_transfer: Date;
    pay: string;
    slip: [];
};

const orderSchema: Schema<IOrder> = new mongoose.Schema({
    user_id: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    order_number : {type: String},
    courier_id: {type: String},
    courier_name: {type: String},
    order_track_no: {type: String},
    cus_platform: {type: String},
    cus_platform_id: {type: String},
    cus_platform_name: {type: String},
    sender_name: {type: String},
    sender_phone: {type: String},
    sender_address: {type: String},
    sender_tumbon: {type: String},
    sender_district: {type: String},
    sender_province: {type: String},
    sender_postcode: {type: String},
    sender_memo: {type: String},
    received_name: {type: String},
    received_phone: {type: String},
    received_address: {type: String},
    received_tumbon: {type: String},
    received_district: {type: String},
    received_province: {type: String},
    received_postcode: {type: String},
    received_memo: {type: String},
    type_product: {type: String},
    select_courters: {type: String},
    is_cod: {type: String},
    couriers_memo: {type: String},
    total: {type: String},
    discount: {type: String},
    shipping_price: {type: String},
    total_amount: {type: String},
    bank: {type: String},
    date_transfer: {type: Date},
    pay: {type: String},
    slip: {type: []},

});

orderSchema.plugin(mongooseDelete, {
  deletedAt: true,
  overrideMethods: "all",
});

const Order: Model<IOrder> = mongoose.model<IOrder>('Order',orderSchema);
export default Order;

           