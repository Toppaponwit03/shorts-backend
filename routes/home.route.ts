const express = require('express');
const router = express.Router();
const homeController = require('../controllers/home.controller');
const authorizeRoles = require('../middlewares/authorizeRoles');

router.get('/home',authorizeRoles('admin'), homeController.home);

export default router;