
const express = require('express');
const router = express.Router();
import ChatBotController from '../controllers/chatbot.controller';
import ReplyChatUseCase from '../use-cases/chatbot/replychat';
import Chatbot from '../services/chatbot.services';
import { orderRepository as OrderRepo } from '../repositories/order.repository';
import OrderDetail from '../repositories/orderDetail.repository';
import OrderUseCase from '../use-cases/orderServices/order';
import ManyProductUseCase from '../use-cases/productServices/getManyProduct';
import { ProductRepository as ProductRepo } from '../repositories/product.repository';

// const router: Router = express.Router();

const orderRepo = new OrderRepo();
const orderDetailRepo = new OrderDetail();
const orderUseCase = new OrderUseCase(orderRepo, orderDetailRepo);

const productRepo = new ProductRepo();
const manyProductUseCase = new ManyProductUseCase(productRepo);

const chatbotService = new Chatbot();
const chatbotUseCase = new ReplyChatUseCase(chatbotService, orderUseCase, manyProductUseCase);
const chatbotController = new ChatBotController(chatbotUseCase);

router.post('/chat', chatbotController.replychatbot);

export default router;
