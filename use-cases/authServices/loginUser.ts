
const bcrypt = require('bcrypt');
import JwtUtil from '../../utils/jwt';

interface Data{
    username: string;
    password: string;
    role: string;
};

class Login {
    private authRepository: any;
    constructor(authRepository: any){
        this.authRepository = authRepository;
    }
    async login (data: Data): Promise<Object>{
        const { username, password } = data;
        
        const user = await this.authRepository.findOneUser({ username: username });
        if(!user) throw new Error('Username is not found !');
    
        const valid = await bcrypt.compare(password, user.password);
        if(!valid) throw new Error('Invalid credentials !');
    
        const accessToken = JwtUtil.generateAccessToken(user);
        const refreshToken = JwtUtil.generateRefreshToken(user);
    
    
        const update_user = await this.authRepository.findByIdAndUpdateUser(
            { _id: user._id },
            {
                $set : {
                    refreshToken : refreshToken,
                }
            },
            { new: true, }   
        );
    
        return {
            refreshToken, accessToken
        }
    }
}

export default Login;