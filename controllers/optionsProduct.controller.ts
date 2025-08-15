import { Request, Response, NextFunction } from 'express';
class ColorController {
    private colorUseCase: any;
    private sizeUseCase: any;

    constructor(colorUseCase: any, sizeUseCase: any){
        this.colorUseCase = colorUseCase;
        this.sizeUseCase = sizeUseCase;
    }
    createColor = async (req: Request, res: Response, next: NextFunction): Promise<any> => {
        try{
            const data = {
                user_id: req.user.id,
                color: req.body.color
            }            
            const createColor = await this.colorUseCase.create(data);
            res.status(201).json({ status: 'success', message: 'success', createColor });
        }catch(err){
            next(err);
        }
    }

    createSize = async (req: Request, res: Response, next: NextFunction): Promise<any> => {     
        try{
            const data = {
                user_id: req.user.id,
                size: req.body.size
            }    
           const size = await this.sizeUseCase.create(data);
           res.status(201).json({ status: 'success', message: 'success', size });
        }catch(err){
            next(err);
        }
    }
}

export default ColorController;