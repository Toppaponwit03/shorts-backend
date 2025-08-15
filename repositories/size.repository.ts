import sizeModel from '../models/size.model';
import sizeEntity from '../entities/size.entity';

class SizeRepository{
    async create(data: sizeEntity): Promise<sizeEntity | any>{
        return await sizeModel.create(data);
    }

    async findOne(data: sizeEntity): Promise<sizeEntity | any>{
        return await sizeModel.findOne(data);
    }
}

export default SizeRepository;