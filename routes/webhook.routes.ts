const express = require('express');
const router = express.Router();

import LogRepository from '../repositories/log.repository';
import WebHookUseCase from '../use-cases/webhookServices/webhook';
import WebHookController from '../controllers/webhook.controller';
import TelegramService from '../services/telegram.services';
import UserRepository from '../repositories/user.repository';


const logRepo = new LogRepository();
const telegramService = new TelegramService();
const userRepository = new UserRepository();
const webhookUseCase = new WebHookUseCase(logRepo, telegramService, userRepository);
const webhookController = new WebHookController(webhookUseCase);


router.post('/courierwebhook',webhookController.WebHook);
router.post('/telegram_webhook',webhookController.TelegramWebhook);


export default router;