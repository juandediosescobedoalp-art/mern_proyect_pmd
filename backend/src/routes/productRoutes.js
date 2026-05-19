import {Router} from 'express';

import {
createProduct, deleteProduct, getProducts, getProductById, updateProduct 
}from '../controllers/productController.js';
import upload from '../middlewares/uploadMiddleware.js';
import validate from '../middlewares/validate.js';
import {
    createProductValidator,
    listProductsValidator,
    productIdValidator,
    updateProductValidation
} from '../validators/productValidators.js';
import authencticate from '../middlewares/authMiddlewares.js';

const router = Router();

router.use(authencticate);

router.get('/', listProductsValidator, validate, getProducts);
router.get('/:id', productIdValidator, validate, getProductById);
router.post('/', upload.single('image'), createProductValidator, validate, createProduct);
router.put('/:id', productIdValidator, updateProductValidation, validate, updateProduct);
router.delete('/:id', productIdValidator, validate, deleteProduct);

export default router;