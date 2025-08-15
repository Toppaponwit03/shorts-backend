import Auth from '../../entities/auth.entity';

interface Data {
  username: string;
  password: string;
  role: string;
};

class Register {
    private authRepository: any;
    constructor(authRepository: any){
        this.authRepository = authRepository;
    }
    async register(data: Data): Promise<Object>{
        const auth = new Auth(data);
        if(!auth.isValidUsername()) throw new Error('Username is valid !');
        if(!auth.isValidPassword()) throw new Error('Password is valid !');
        if(!auth.isValidRole()) throw new Error('Role is valid !');
        
        const checkDupicateUser = await this.authRepository.findOneUser({ username: data.username });
        if(checkDupicateUser) throw new Error('Username are Already !');
        return this.authRepository.register(data);
    }

}

export default Register;