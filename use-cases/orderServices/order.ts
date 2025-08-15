import { Double } from "mongoose";

import Order from '../../entities/order.entity';
import OrderDetailRepository from '../../repositories/orderDetail.repository';
import OrderDetailEntity from '../../entities/orderDetail.entity';


interface Data {
    id: String;
    product_lists: [];
    user_id: string;
    page?: number;
    limit?: number;
};

interface Product {
    product_id: string;
    product_qty: number;
    product_thumnail: string;
    product_name: string;
    product_cost: Double;
    product_price: Double;
    product_weight: number;
    product_width: number;
    product_length: number;
    product_height: number;
};

class OrderUseCase {
    private orderRepository;
    private orderDetailRepository;

    constructor(orderRepository: any, orderDetailRepository: any){
        this.orderRepository = orderRepository;
        this.orderDetailRepository = orderDetailRepository;
    }
    async create(data: Order): Promise<Object>{
        const order_entity = new Order(data);

        if(!order_entity.checkProductLists) throw new Error('ไม่พบข้อมูลสินค้าในใบสั่งซื้อ');
        if(!data.product_lists) throw new Error(' ไม่พบข้อมูลสินค้า ');
        let message_response;
        const find_data_order = { 
                user_id: data.user_id, 
                cus_platform_id: data.cus_platform_id
            };
        const data_update = data;
        const option_order = { upsert: true, new: true };

        const order = await this.orderRepository.findOneAndUpdate(find_data_order, data_update, option_order);
        if(!order) throw new Error("cannot create order");

 
        // create details
        let find, data_detail, option;
        let product_qty, product_cost, product_price, order_detail_id;
        await Promise.all(
            data.product_lists.map(async (product: Product) => { 
                
                const find_order_detail = await this.orderDetailRepository.findOne({ user_id: data.user_id, cus_platform_id: data.cus_platform_id, product_id: product.product_id });
                                      
                if(find_order_detail){
                    order_detail_id = find_order_detail._id;
                    product_qty = find_order_detail.product_qty + product.product_qty;
                    product_cost = find_order_detail.product_cost + product.product_cost;
                    product_price = find_order_detail.product_price + product.product_price;
                }else{
                    order_detail_id = null;
                    product_qty = product.product_qty;
                    product_cost = product.product_cost;
                    product_price = product.product_price; 
                }

                find = {
                    product_id: product.product_id,
                    order_id: order._id
                }
                data_detail = {
                    $set : {
                        order_id: order._id,
                        user_id: data.user_id,
                        cus_platform: order.cus_platform,
                        cus_platform_id: order.cus_platform_id,
                        cus_platform_name: order.cus_platform_name,
                        product_thumnail: product.product_thumnail,
                        product_id: product.product_id,
                        product_name: product.product_name,
                        product_qty: product_qty,
                        product_cost: product_cost,
                        product_price: product_price,
                        product_weight: product.product_weight,
                        product_width: product.product_width,
                        product_length: product.product_length,
                        product_height: product.product_height
                    }
                }
                option = {
                    new: true,
                    upsert: true
                }       
                await this.orderDetailRepository.findOneAndUpdate(find, data_detail, option);    

            })
        )
        
        const response = {
            status: 'success',
            message: 'สร้างออเดอร์สำเร็จ',
            order: order
        }
        return response;

    }

    async cancel(data: Order): Promise<Object>{
        const find_order_detail = await this.orderDetailRepository.findOne(
            { 
                user_id: data.user_id, 
                cus_platform_id: data.cus_platform_id,  
                product_id: data.product_id
            }
        );
        if(!find_order_detail) throw new Error("cannot find order detail");

        const currentQty = Number(find_order_detail.product_qty) || 0;
        const qtyToDeduct = Number(data.cancel_qty) || 0;

        find_order_detail.product_qty = Math.max(currentQty - qtyToDeduct, 0);


        

        let find = { order_id: find_order_detail.order_id };
        let dataupdate = { $set: find_order_detail } ;
        let option = { upsert: true, new: true }

        // console.log(find, dataupdate, option);
        

        return await this.orderDetailRepository.findOneAndUpdate(find, dataupdate, option);
         
    }

    async findAll(data: Data): Promise<Object>{
        const page: number = data.page || 1;
        const limit: number = data.limit || 10;
        const skip = (page - 1) * limit;
        const option = { limit,skip };
           
       
        delete data.page;
        delete data.limit;

        const order = await this.orderRepository.findAll(data, option);
        const total_order = await this.orderRepository.countDocuments(data);
        return {total_order,order};
    }

    async findOne(data: Order): Promise<Object>{
        const order = new Order(data);
        if(!order.checkId()) throw new Error('ไม่มีพารามิเตอร์ id');
        const getOrder = await this.orderRepository.findOne(data);
        return getOrder;
    }
}

export default OrderUseCase;