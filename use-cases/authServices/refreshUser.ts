const jwtGenerate = require('../../utils/jwt');
const jwt = require('jsonwebtoken');


class RefreshToken{
    private authRepository: any;
    constructor(authRepository: any){
        this.authRepository = authRepository;
    };
    async refresh(refreshToken: string): Promise<Object>{
            if(!refreshToken) throw new Error('refreshToken is required !');
            
            const payload = jwt.verify(refreshToken,process.env.JWT_REFRESH_SECRET);
            const user = await this.authRepository.findById(payload.id);
    
            if(!user || user.refreshToken != refreshToken) throw new Error('Invalid refresh token');
    
            const newAccessToken = jwtGenerate.generateAccessToken(user);
            const newRefreshToken = jwtGenerate.generateRefreshToken(user);
    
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
                newAccessToken, newRefreshToken
            }
    }
}

export default RefreshToken;