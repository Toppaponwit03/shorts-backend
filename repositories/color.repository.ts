import colorModel from '../models/color.model';
import colorEntity from '../entities/color.entity';

class ColorRepository {
    async create(data: colorEntity): Promise<colorEntity | any>{
        return await colorModel.create(data);
    }

    async findOne(data: colorEntity): Promise<colorEntity | any>{
        return await colorModel.findOne(data);
    }
}

export default ColorRepository;