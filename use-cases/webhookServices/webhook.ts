import LogEntity from '../../entities/log.entity';
class Webhook {
    private webhookRepository: any;
    private telegramService: any;
    private userRepository: any;

    constructor(webhookRepository: any, telegramService: any, userRepository: any){
        this.webhookRepository = webhookRepository;
        this.telegramService = telegramService;
        this.userRepository = userRepository;
    }

    async createLog(data: LogEntity): Promise<LogEntity>{   
        const log_type = 'createLog';     
        return await this.webhookRepository.createLog({log_type: log_type, data: data});
    }

    async replyChatBot(data: any): Promise<Object>{
        const { message } = data;
        const keyword = message.text;
        let text;

        switch (keyword) {
            case 'ขอสรุป':
                text = 'ส่งการขอสรุป เรียบร้อย';
                break;
        
            default:
                break;
        }

        if(!text) throw new Error('Cannot found keyword');

        const findUser = await this.userRepository.findOne({ telegram_chat_id: message.chat.id });
        
        return this.telegramService.sendMessage(findUser.telegram_token, findUser.telegram_chat_id, text);
    }
}

export default Webhook;