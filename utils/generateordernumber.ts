
import Order from '../models/order.model';

const generateordernmuber = async (user_id: string): Promise<number> => {
    const countorder = await Order.countDocuments({ user_id });
    return countorder + 1;
}


export default generateordernmuber;