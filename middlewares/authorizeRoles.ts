import { Request, Response, NextFunction } from 'express';



const authorizeRoles = (...roles: string[]): any => {
    return (req: Request, res: Response, next: NextFunction) => {
        if(!req.user ){
            return res.status(403).json({ message: 'Not has roles !' });
        }
        next();
    }
}

export default authorizeRoles;