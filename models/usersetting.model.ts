
import mongoose, { Types, Document, Schema, Model } from "mongoose";
const mongooseDelete = require('mongoose-delete');

export interface IUserSetting extends Document {
    user_id: Types.ObjectId;
    telegram_token: string;
    telegram_chat_id: string;
    telegram_notification: boolean;
}

const userSettingSchema: Schema<IUserSetting> = new mongoose.Schema({
    user_id: { type: mongoose.Schema.ObjectId, require: true, ref: 'User' },
    telegram_token: { type: String },
    telegram_chat_id: { type: String },
    telegram_notification: {type: Boolean},
});

userSettingSchema.plugin(mongooseDelete,{
    deletedAt: true,
    overrideMethods : "all"
});

const UserSetting: Model<IUserSetting> = mongoose.model<IUserSetting>('UserSetting',userSettingSchema);
export default UserSetting;


