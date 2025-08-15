import { Request, Response, NextFunction } from 'express';

class ChatBotController {
  private chatbotUseCase: any; // แนะนำแก้เป็น type ที่ถูกต้องของ use case

  constructor(chatbotUseCase: any) {
    this.chatbotUseCase = chatbotUseCase;
  }

  replychatbot = async (req: Request, res: Response, next: NextFunction): Promise<Response | void> => {
    try {
      const replychat = await this.chatbotUseCase.replychat(req.body);
      return res.status(200).json({ replychat });
    } catch (error: unknown) {
      next(error);
    }

  };
}

export default ChatBotController;
