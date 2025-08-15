type OrderType = {
    _id: string;
    product_lists: [];
    user_id: string;
    page?: number;
    limit?: number;
    product_qty: number;
    cus_platform_id: string;
    cancel_qty: number;
    product_id: string;

};

class Order {
    _id: string;
    product_lists: [];
    user_id: string;
    page?: number;
    limit?: number;
    product_qty: number;
    cus_platform_id: string;
    cancel_qty: number;
    product_id: string;


    constructor ({ _id, product_lists, user_id, page, limit, product_qty, cus_platform_id, cancel_qty, product_id }: OrderType) {
        this._id = _id;
        this.product_lists = product_lists;
        this.user_id = user_id;
        this.page = page;
        this.limit = limit;
        this.product_qty = product_qty;
        this.cus_platform_id = cus_platform_id;
        this.cancel_qty = cancel_qty;
        this.product_id = product_id;

    }

    checkId(): boolean{
        return this._id.trim().length > 0;
    }

    checkProductLists(): boolean{
        return this.product_lists.length > 0;
    }

}
export default Order;