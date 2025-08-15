
const bcrypt = require('bcrypt');

import { Request, Response, NextFunction } from 'express';

class AuthController {
    private registerUserUseCase: any;
    private loginUserUseCase: any;
    private refreshUseCase: any;

    constructor(registerUserUseCase: any, loginUserUseCase: any, refreshUseCase: any){
        this.registerUserUseCase = registerUserUseCase;
        this.loginUserUseCase = loginUserUseCase;
        this.refreshUseCase = refreshUseCase;
    }

    register = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        const { username, password, role } = req.body;
        try{
            const hashed = await bcrypt.hash(password, 10);
            const user = await this.registerUserUseCase.register({ username, password: hashed, role });
            res.status(201).json({ok: true,message: 'User is created', data: user });

        }catch(err){
            next(err);    
        }
    }
    
    login = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try{
            const user = await this.loginUserUseCase.login(req.body);
            res.json({ok: true, message: 'success', data: user });
        }catch(err){
            next(err);
        }
    }
    
    refreshToken = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        const { refreshToken } = req.body;
        try{
            const user = await this.refreshUseCase.refresh(refreshToken);
             res.json({status: 'success', message: 'success', user });
        }catch(err){
            next(err);
        }
    }
}

export default AuthController;