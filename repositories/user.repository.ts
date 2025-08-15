
import userSettingModel from '../models/usersetting.model';
import userModel from '../models/user.model';


class UserRepository{
    async findOneAndUpdate(find: Object, data: Object, option: Object): Promise<Object | any>{        
        return await userSettingModel.findOneAndUpdate(find, data, option);
    }

    async find(data: Object): Promise<Object | any>{
        return await userSettingModel.find(data);
    }
    async findOne(data: Object): Promise<Object | any>{
        console.log("data user", data);
        
        return await userModel.findOne(data);
    }
}

export default UserRepository;