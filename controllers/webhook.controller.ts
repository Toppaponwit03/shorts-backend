
import { Request, Response, NextFunction } from 'express';


class WebhookController {
    private webHookUseCase: any;
    constructor (webHookUseCase: any) {
        this.webHookUseCase = webHookUseCase;
    }

    WebHook = async (req: Request, res: Response, next: NextFunction): Promise<any> => {
        try{
            const courierHook = await this.webHookUseCase.createLog(req.body);
            res.status(201).json({ status: 'success', message: 'success', courierHook });
        }catch (err) {
            next(err);
        }
    }

    TelegramWebhook = async (req: Request, res: Response, next: NextFunction): Promise<any> => {
        try{
            const telegram = await this.webHookUseCase.replyChatBot(req.body);
            return res.status(201).json(telegram);
        }catch (error) {
            next(error);
        }
    }
}


export default WebhookController;