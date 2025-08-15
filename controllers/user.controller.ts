import { Request, NextFunction, Response } from "express";

class UserController {
    private userUseCase: any;
    private createaddressUseCase: any;

    constructor( userUseCase: any, createaddressUseCase: any ){
        this.userUseCase = userUseCase;
        this.createaddressUseCase = createaddressUseCase;
    }

    updateUserSetting = async(req: Request, res: Response, next: NextFunction): Promise<any> => {
        try {
            const user_id = req.user.id;
            const { 
                telegram_token,
                telegram_chat_id,
                telegram_notification 
            } = req.body;

            const data = {
                user_id,
                telegram_token,
                telegram_chat_id,
                telegram_notification 
            };
            const userSetting = await this.userUseCase.updateUser(data);
            res.status(201).json({ status: 'success', message: 'success', data: userSetting });
        } catch (error) {
            next(error); 
        }
    }

    createaddress = async (req: Request, res: Response, next: NextFunction): Promise<any> => {
        try {
            const { id: user_id } = req.user;
            const data = { user_id, ...req.body };
            const createAddress = await this.createaddressUseCase.createAddress(data);
            res.status(201).json({ status: 'success', message: 'สร้างที่อยู่เรียบร้อย', data : createAddress });
        } catch (error) {
            next(error);
        }
    }

    getUser = async(req: Request, res: Response, next: NextFunction): Promise<any> => {
        try{
            const {user_id} = req.params;
            const data = {
                _id: user_id,
            };
            const user = await this.userUseCase.findUser(data);
            res.status(201).json({ status: 'success', message: 'success', data: user });
        }catch(error){
            next(error);
        }
    }
}

export default UserController;