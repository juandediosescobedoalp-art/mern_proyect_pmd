import {body, param} from "express-validator";

export const createProductValidator = [
    body('name').trim().notEmpty().withMessage('Name is required').isLength({min: 2}).withMessage('Name must have at least 2 characters'),
    body('description').trim().notEmpty().withMessage('Description is required'),
    body('price').notEmpty().withMessage('Price is required').isFloat({min: 0}).withMessage('Price must be a positive number'),
    body('category').trim().notEmpty().withMessage('Category is required'),
    body('stock').notEmpty().withMessage('Stock is required').isInt({min: 0}).withMessage('Stock must be a positive integer')
];

export const listProductsValidator = [];

export const productIdValidator = [
    param('id').isMongoId().withMessage('Invalid product ID')
];

export const updateProductValidation = [
    param('id').isMongoId().withMessage('Invalid product ID'),
    body('name').optional().trim().isLength({min: 2}).withMessage('Name must have at least 2 characters'),
    body('description').optional().trim(),
    body('price').optional().isFloat({min: 0}).withMessage('Price must be a positive number'),
    body('category').optional().trim(),
    body('stock').optional().isInt({min: 0}).withMessage('Stock must be a positive integer')
];

export const registerValidation = [
    body('name').trim().notEmpty().withMessage('Name is required').isLength({min: 2}).withMessage('Name must have at least 2 characters'),
    body('email').trim().notEmpty().withMessage('Email is required').isEmail().withMessage('Email must be valid').normalizeEmail(),
    body('password')
    .notEmpty()
    .withMessage('Password is required')
    .isLength({min: 8})
    .withMessage('Password must have at least 8 characters')
    .matches(/[A-Z]/)
    .withMessage('Password must contain one uppercase character')
    .matches(/[0-9]/)
    .withMessage('Password must contain one number')
];

export const loginValidation = [
    body('email').trim().notEmpty().withMessage('Email is required').isEmail().withMessage('Email must be valid').normalizeEmail(),
    body('password').notEmpty().withMessage('Password is required')
];

