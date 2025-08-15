import cron from 'node-cron';
import TelegramUseCase from '../use-cases/telegramServices/telegram';
import TelegramService from '../services/telegram.services';
import LogRepository from '../repositories/log.repository';
import UserRepository from '../repositories/user.repository';

const telegramService = new TelegramService();
const logRepository = new LogRepository();
const userRepository = new UserRepository();
const telegramUseCase = new TelegramUseCase(telegramService, logRepository, userRepository)


const job = cron.schedule('* * * * *',async () => {
    try{
        const sendmessage = await telegramUseCase.sendMessageSummaryOrder();
        console.log('🔁 Cron job running every minute', sendmessage);
    }catch(err){
        console.log(err);
        
    }
});

export default job;