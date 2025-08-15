import mongoose  from "mongoose";
import { Request, Response, NextFunction } from 'express';

declare module 'express' {
    interface Request {
        user: {
            id: string
        }
    }
}
class OrderController {
    private orderUserCase: any;
    constructor(orderUserCase: any){
        this.orderUserCase = orderUserCase;
    }
    createOrder = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        const user_id = req.user.id;
        const {
            id,
            courier_id,
            courier_name,
            order_track_no,
            cus_platform,
            cus_platform_id,
            cus_platform_name,
            sender_name,
            sender_phone,
            sender_address,
            sender_tumbon,
            sender_district,
            sender_province,
            sender_postcode,
            sender_memo,
            received_name,
            received_phone,
            received_address,
            received_tumbon,
            received_district,
            received_province,
            received_postcode,
            received_memo,
            type_product,
            select_courters,
            is_cod,
            couriers_memo,
            total,
            discount,
            shipping_price,
            total_amount,
            bank,
            date_transfer,
            pay,
            slip,
            product_lists
        } = req.body;
    
        try{
            const data = {
                id: id,
                user_id: user_id,
                order_number : "",
                courier_id,
                courier_name,
                order_track_no,
                cus_platform,
                cus_platform_id,
                cus_platform_name,
                sender_name,
                sender_phone,
                sender_address,
                sender_tumbon,
                sender_district,
                sender_province,
                sender_postcode,
                sender_memo,
                received_name,
                received_phone,
                received_address,
                received_tumbon,
                received_district,
                received_province,
                received_postcode,
                received_memo,
                type_product,
                select_courters,
                is_cod,
                couriers_memo,
                total,
                discount,
                shipping_price,
                total_amount,
                bank,
                date_transfer,
                pay,
                slip,
                product_lists
    
            }
            const create_order = await this.orderUserCase.create(data);
            res.status(201).json(create_order);
        }catch(err){
            next(err);
        }
    }
    
    getOrder = async (req: Request, res: Response, next: NextFunction): Promise<any> => {
        const { order_id } = req.body;
        const user_id = req.user.id;
        if(!order_id) return res.status(401).json({ message: 'ไม่มีข้อมูลพารามิเดตอร์ order_id' });
        if (!mongoose.Types.ObjectId.isValid(order_id)) {
            return res.status(401).json({ error: true, message: `Invalid order_id: ${order_id}` })
        }
    
        try{
            const order = await this.orderUserCase.findOne({ _id: order_id, user_id: user_id });
            if(!order) return res.status(404).json({error: true, message: 'ไม่พบใบสั่งซื้อ', order_id: order_id });
            res.status(201).json({error: false, message: 'success', order: order});
        }catch(err){
            next(err);
        }
    }
    
    getManyOrders = async (req: Request, res: Response, next: NextFunction): Promise<any> => {
        const user_id = req.user.id;
        const { page = 1, limit = 15 } = req.body;
        const data = { 
            user_id,
            page: parseInt(page), 
            limit: parseInt(limit) 
        }

        try{
            const order = await this.orderUserCase.findAll(data);
            if(!order.order) return res.status(404).json({ error: false, message: 'ไม่พบข้อมูลใบสั่งซื้อ' });

            const count_order = order.total_order;
            const total_page = Math.ceil(count_order / limit);
            res.status(201).json({ 
                status: 'success', 
                message: 'success', 
                count_order: count_order,
                page: page, 
                total_page: total_page,
                limit: limit,
                order: order.order
            });

        }catch(err){
            next(err);
        }
    }
}

export default OrderController;