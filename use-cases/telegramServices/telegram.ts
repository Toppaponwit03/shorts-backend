interface DataUser {
    telegram_token: string;
    telegram_chat_id: string;
};

class TelegramUseCase {
    private telegramService: any; 
    private logRepository: any; 
    private userRepository: any;

    constructor(telegramService: any, logRepository: any, userRepository: any){
        this.telegramService = telegramService;
        this.logRepository = logRepository;
        this.userRepository = userRepository;
    }

    async sendMessageSummaryOrder(): Promise<any | void>{
        // find user has telegram token
        const dataUser = {
            telegram_token:{ $ne: null },
            telegram_chat_id:{ $ne: null },
            telegram_notification: true,
        }
        const findUser = await this.userRepository.find(dataUser);
        if(!findUser) throw new Error('not have user');

        //loop send summary order
        let text;
        let sendmessage;
        let createLog;
        const results =  await Promise.allSettled(
            
            findUser.map(async ({telegram_token, telegram_chat_id}: DataUser) => {
                // get summary order

                // set text
                text = 'test message order';

                // sendmessage
                sendmessage = await this.telegramService.sendMessage(telegram_token, telegram_chat_id, text);
   
                // createlog
                let data = {
                    log_type: 'send summary order telegram',
                    data: sendmessage
                }
                createLog = this.logRepository.createLog(data);

                return 'success';
            })
        )
        return results;
    }

}

export default TelegramUseCase;