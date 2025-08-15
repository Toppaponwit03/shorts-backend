import orderModel from '../models/order.model';
import orderEntity from '../entities/order.entity';

interface Option {
    skip: number,
    limit: number
};

class orderRepository {
    async findOne(data: orderEntity): Promise<orderEntity | any>{
        return await orderModel.findOne(data);
    }

    async findAll(data: orderEntity, option: Option): Promise<orderEntity | any>{
        return await orderModel.find(data).skip(option.skip).limit(option.limit);
    }

    async create(data: orderEntity): Promise<orderEntity | any>{
        return await orderModel.create(data);
    }

    async update(data: orderEntity): Promise<orderEntity | any>{
        return await orderModel.findByIdAndUpdate(data);
    }

    async countDocuments(data: orderEntity): Promise<orderEntity | any>{
        return await orderModel.countDocuments(data);
    }

    async findOneAndUpdate(find: Object, data: Object, option: Object): Promise<orderEntity | any>{
        return await orderModel.findOneAndUpdate(find, data, option);
    }
}

export {orderRepository};