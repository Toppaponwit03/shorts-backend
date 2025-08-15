const express = require('express');
const router = express.Router();

import {ProductRepository} from '../repositories/product.repository';
import CreateProductUseCase from '../use-cases/productServices/createProduct';
import DeleteProductUseCase from '../use-cases/productServices/deleteProduct';
import GetManyProductUseCase from '../use-cases/productServices/getManyProduct';
import GetProductUseCase from '../use-cases/productServices/getProduct';
import UpdateProductUseCase from '../use-cases/productServices/updateProduct';
import ProductController from '../controllers/product.controller';


const productRepo = new ProductRepository();
const createProduct = new CreateProductUseCase(productRepo);
const deleteProduct = new DeleteProductUseCase(productRepo);
const getManyProduct = new GetManyProductUseCase(productRepo);
const getProduct = new GetProductUseCase(productRepo);
const updateProduct = new UpdateProductUseCase(productRepo);

const productController = new ProductController(
    createProduct,
    getProduct,
    getManyProduct,
    updateProduct,
    deleteProduct,
);

router.get('/getproduct',productController.getProduct);
router.get('/getmanyproduct',productController.getManyProduct);
router.post('/product',productController.createproduct);
router.put('/product',productController.updateProduct);
router.delete('/product',productController.deleteProduct);

export default router;