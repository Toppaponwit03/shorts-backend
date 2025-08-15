require('dotenv').config();
import cors from 'cors';
import express from 'express';
import { verifyToken } from './middlewares/jwt.middleware';
import authRoutes from './routes/auth.routes';
import productRoutes from './routes/product.routes';
import orderRoutes from './routes/order.routes';
import optionsRoutes from './routes/options.routes';
import webhookRoutes from './routes/webhook.routes';
import userRoutes from './routes/user.routes';
import chatbotRoutes from './routes/chatbot.routes';

import videoRoutes from './routes/video.routes';
import path from 'path';



const app = express();
app.use(express.json());
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/uploads', express.static(path.join(__dirname, 'uploads')));


app.use('/api/v1/product', verifyToken, productRoutes);
app.use('/api/v1/order', verifyToken, orderRoutes);
app.use('/api/v1/options', verifyToken, optionsRoutes);
app.use('/api/v1/webhook', verifyToken, webhookRoutes);
app.use('/api/v1/user', verifyToken, userRoutes);
app.use('/api/v1/chatbot', verifyToken, chatbotRoutes);
app.use('/api/v1/post', verifyToken, videoRoutes);

export default app;






