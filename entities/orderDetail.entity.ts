type DetailType = {
    order_id: string;
    user_id: string
    cus_platform: string;
    cus_platform_id: string;
    cus_platform_name: string;
    product_id: string;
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

class OrderDetail {
    order_id: string;
    user_id: string;
    cus_platform: string;
    cus_platform_id: string;
    cus_platform_name: string;
    product_id: string;
    product_qty: number;
    product_thumnail: string;
    product_name: string;
    product_cost: number;
    product_price: number;
    product_weight: number;
    product_width: number;
    product_length: number;
    product_height: number;

    constructor({ 
        order_id, 
        user_id, 
        cus_platform, 
        cus_platform_id, 
        cus_platform_name, 
        product_id, 
        product_qty,
        product_thumnail,
        product_name,
        product_cost,
        product_price,
        product_weight,
        product_width,
        product_length,
        product_height
    }: DetailType){
        this.order_id = order_id;
        this.user_id = user_id;

        this.cus_platform = cus_platform;
        this.cus_platform_id = cus_platform_id;
        this.cus_platform_name = cus_platform_name;
        this.product_id = product_id;
        this.product_qty = product_qty;
        this.product_thumnail = product_thumnail;
        this.product_name = product_name;
        this.product_cost = product_cost;
        this.product_price = product_price;
        this.product_weight = product_weight;
        this.product_width = product_width;
        this.product_length = product_length;
        this.product_height = product_height;


    }

    checkOrderId(): boolean{
        return !this.order_id;
    }
}

export default OrderDetail;