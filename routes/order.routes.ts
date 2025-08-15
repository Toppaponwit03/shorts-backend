const express = require('express');
const router = express.Router();
import {orderRepository as OrderRepository} from '../repositories/order.repository';
import OrderDetailRepository from '../repositories/orderDetail.repository';
import OrderUseCase from '../use-cases/orderServices/order';
import OrderController from '../controllers/order.controller';


const orderRepository = new OrderRepository();
const orderDetailRepository = new OrderDetailRepository();
const orderUserCase = new OrderUseCase(orderRepository, orderDetailRepository);


const orderController = new OrderController(orderUserCase);


router.get('/getorder', orderController.getOrder);
router.get('/getmanyorders', orderController.getManyOrders);
router.post('/createorder', orderController.createOrder);

export default router;