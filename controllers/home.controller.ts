
import { Request, Response } from 'express';
class Home {
    async home(req: Request, res: Response): Promise<any> {
        res.json({ message: 'Welcome Admin!', user : req.user });
    }
}

export default Home;