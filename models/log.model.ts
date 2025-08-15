import mongoose, { Document, Model, Schema } from 'mongoose';
const mongooseDelete = require('mongoose-delete');

export interface ILog extends Document {
  log_type: string;
  date: Date;
  data: Object;
};

const logShema: Schema<ILog> = new mongoose.Schema({
    log_type: {type: String},
    date: { type: Date, default: Date.now },
    data: { type: Object }
});

logShema.plugin(mongooseDelete, {
  deletedAt: true,
  overrideMethods: "all",
});
 const Log: Model<ILog> = mongoose.model<ILog>('Log',logShema);
 export default Log;