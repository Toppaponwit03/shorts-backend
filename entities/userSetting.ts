type SettingType = {
    user_id: string;
}

class UserSetting {
    user_id: string;
    constructor({user_id}: SettingType){
        this.user_id = user_id;
    }

    isValidUser_id(): boolean{
        return this.user_id.trim().length > 0;
    }
}

export default UserSetting;