import mongoose,{Types, Document, Schema, Model } from 'mongoose';

export interface IAddress extends Document {
    user_id: Types.ObjectId;
    name: string;
    phone: string;
    address: string;
    sub_district: string;
    district: string;
    province: string;
    postcode: string;
    main: boolean
    status: string;
};

const addressSchema: Schema<IAddress> = new mongoose.Schema({
    user_id: { type: mongoose.Schema.ObjectId, ref: 'User' },
    name: { type: String },
    phone: { type: String },
    address: { type: String },
    sub_district: { type: String },
    district: { type: String },
    province: { type: String },
    postcode: { type: String },
    main: { type: Boolean },
    status: {type: String}
});

const Address: Model<IAddress> = mongoose.model<IAddress>('Address', addressSchema);
export default Address;

