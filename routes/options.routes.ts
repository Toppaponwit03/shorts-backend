const express = require('express');
const router = express.Router();

import OptionsController from '../controllers/optionsProduct.controller';
import ColorUseCase from '../use-cases/optionsServices/createColorServices';
import SizeUseCase from '../use-cases/optionsServices/createSizeServices';
import ColorRepository from '../repositories/color.repository';
import SizeRepository from '../repositories/size.repository';


const colorRepository = new ColorRepository();
const sizeRepository = new SizeRepository();

const colorUsecase = new ColorUseCase(colorRepository);
const sizeUsecase = new SizeUseCase(sizeRepository);

const optionsController = new OptionsController(colorUsecase, sizeUsecase);


router.post('/createcolor', optionsController.createColor);
router.post('/createsize', optionsController.createSize);

export default router;