
import OrderDetailEntity from '../../entities/orderDetail.entity';

class OrderDetail {
    private orderDetailRepository: any
    constructor(orderDetailRepository: any){
        this.orderDetailRepository = orderDetailRepository;
    }
    async create(data: OrderDetailEntity): Promise<OrderDetailEntity>{
        const order_detail = new OrderDetailEntity(data);
        if(!order_detail.checkOrderId()) throw new Error('ไม่พบพารามิเตอร์ id');

        const create_orderdetail = this.orderDetailRepository.create(data);
        return create_orderdetail;
    }
}

module.exports = OrderDetail;