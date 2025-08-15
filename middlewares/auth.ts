const authMiddleware = (req: any, res: any, next: any): any => {
    const token = req.headers.authorization;


    if(token === 'supersecret'){
        next();
    }else{
        res.status(401).json({ message: 'Unauthorized' });
    }
}

module.exports = authMiddleware;