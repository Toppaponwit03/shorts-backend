const jwt = require('jsonwebtoken')

interface User {
    _id: string,
    username: string,
    role: string
};

class JwtUtil {

    generateToken = (userId: string): string => {
        return jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: '1h' });
    }
    
    static generateAccessToken = (user: User): any => {
        return jwt.sign({ id: user._id, username: user.username, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1d' });
    }
    static generateRefreshToken = (user: User): string => {
        return jwt.sign({ id: user._id, username: user.username, role: user.role }, process.env.JWT_REFRESH_SECRET, { expiresIn: '7d' });
    }
}

export default JwtUtil;

