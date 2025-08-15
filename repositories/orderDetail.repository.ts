import orderDetailModel from '../models/orderdetail.model';
import orderDetailEntity from '../entities/orderDetail.entity';

class OrderDetailRepository {
    async findOneAndUpdate(find: Object, data: Object, option:Object): Promise<orderDetailEntity  | any>{  
       return await orderDetailModel.findOneAndUpdate(find, data, option);
    }

    async find(data: Object): Promise<orderDetailEntity  | any>{  
       return await orderDetailModel.find(data);
    }

    async findOne(data: Object): Promise<orderDetailEntity  | any>{  
       return await orderDetailModel.findOne(data);
    }
}

export default OrderDetailRepository;