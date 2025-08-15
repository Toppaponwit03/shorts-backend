const express = require('express');
const router = express.Router();

import AuthController from '../controllers/auth.controller';
import authRepository from '../repositories/auth.repository';
import registerUserUseCase from '../use-cases/authServices/registerUser';
import loginUserUseCase from '../use-cases/authServices/loginUser';
import refreshUseCase from '../use-cases/authServices/refreshUser';

const authRepo = new authRepository();
const regusterUser = new registerUserUseCase(authRepo);
const loginUser = new loginUserUseCase(authRepo);
const refreshUser = new refreshUseCase(authRepo);
const authController = new AuthController(regusterUser, loginUser, refreshUser);


router.post('/register', authController.register);
router.post('/login', authController.login);
router.post('/refresh', authController.refreshToken);


export default router;
