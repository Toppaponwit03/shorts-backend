const express = require('express');
const router = express.Router();

import UserRepository from '../repositories/user.repository';
import UserUseCase from '../use-cases/userServices/updateUser';
import AddressRepository from '../repositories/address.repository';
import AddressUserCase from '../use-cases/address/createAddress';
import UserController from '../controllers/user.controller';

const userRepo = new UserRepository();
const addressRepo = new AddressRepository();
const createaddressUseCase = new AddressUserCase(addressRepo);
const userUseCase = new UserUseCase(userRepo);
const userController = new UserController(userUseCase, createaddressUseCase);

router.get('/:user_id',userController.getUser);
router.put('/updatesetting',userController.updateUserSetting);
router.post('/createaddress',userController.createaddress);




export default router;