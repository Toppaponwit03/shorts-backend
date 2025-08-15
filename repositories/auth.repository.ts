

import authModel from '../models/user.model';

class AuthRepository {
    async register(data: Object): Promise<Object>{
        return await authModel.create(data);
    }

    async findOneUser(data: Object): Promise<Object | any>{
        return await authModel.findOne(data);
    }

    async findByIdAndUpdateUser(find: Object, data: Object, option: Object): Promise<Object | any>{
        return await authModel.findByIdAndUpdate(find, data, option);
    }

    async findById(id: string): Promise<Object | any>{
        return await authModel.findById(id);
    }
}

export default AuthRepository;