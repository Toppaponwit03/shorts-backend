import logCourierModel from '../models/log.model';

class LogRepository{
    async createLog(data: Object): Promise<Object>{
        return await logCourierModel.create(data);
    }
}

export default LogRepository;