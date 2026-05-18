import {Router} from 'express';

import {
createProduct, deleteProduct, getAllProducts, getProductById, updateProduct 
}from '../controllers/productController.js';
import validate from '../middlewares/authMiddlewares.js';
import upload from '../middlewares/uploadMiddleware.js';
import validate from '../validators/productValidator.js';
import {
    createProductValidator,
    listProductsValidator,
    productIdValidator,
    updateProductValidation
} from '../validators/productValidator.js';
import authencticate from '../middlewares/authMiddlewares.js';

const router = Router();

router.use(authencticate);

router.get('/',listProductsValidator, validate, getAllProducts);
router.get('/:id', productIdValidator, validate, getProductById);
router.post('/', upload.single('image'), createProductValidation,validate,createProduct);
router.put('/:id',productIdValidator, updateProductValidation, validate, updateProduct);
router.delete('/:id', productIdValidator, validate, deleteProduct);

export default router;