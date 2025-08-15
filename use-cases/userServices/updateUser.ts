import UserEntity from '../../entities/userSetting';

class User {
    private userRepository: any;
    constructor(userRepository: any){
        this.userRepository = userRepository;   
    }

    async updateUser(data: UserEntity): Promise<UserEntity>{
        const find = { user_id: data.user_id };
        const option = { new: true, upsert: true };

        // delete data.user_id;
        const update = {
            $set : data
        }

        // console.log(find, update, option);
        
        return await this.userRepository.findOneAndUpdate(find, update, option);
    }

    async findUser(data: UserEntity): Promise<UserEntity>{
        const user = await this.userRepository.findOne(data);       
        return user;
    }

    
}

export default User;