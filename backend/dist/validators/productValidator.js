"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.productIdValidator = exports.productUpdateValidator = exports.productCreateValidator = void 0;
const express_validator_1 = require("express-validator");
exports.productCreateValidator = [
    (0, express_validator_1.body)('name')
        .trim()
        .notEmpty()
        .withMessage('Product name is required')
        .isLength({ max: 100 })
        .withMessage('Name cannot exceed 100 characters'),
    (0, express_validator_1.body)('description')
        .trim()
        .notEmpty()
        .withMessage('Product description is required')
        .isLength({ max: 1000 })
        .withMessage('Description cannot exceed 1000 characters'),
    (0, express_validator_1.body)('price')
        .isFloat({ min: 0.01 })
        .withMessage('Price must be a positive number'),
    (0, express_validator_1.body)('quantity')
        .isInt({ min: 0 })
        .withMessage('Quantity must be a non-negative integer'),
];
exports.productUpdateValidator = [
    (0, express_validator_1.param)('id')
        .isUUID()
        .withMessage('Invalid product ID format'),
    (0, express_validator_1.body)('name')
        .optional()
        .trim()
        .notEmpty()
        .withMessage('Product name cannot be empty')
        .isLength({ max: 100 })
        .withMessage('Name cannot exceed 100 characters'),
    (0, express_validator_1.body)('description')
        .optional()
        .trim()
        .notEmpty()
        .withMessage('Product description cannot be empty')
        .isLength({ max: 1000 })
        .withMessage('Description cannot exceed 1000 characters'),
    (0, express_validator_1.body)('price')
        .optional()
        .isFloat({ min: 0.01 })
        .withMessage('Price must be a positive number'),
    (0, express_validator_1.body)('quantity')
        .optional()
        .isInt({ min: 0 })
        .withMessage('Quantity must be a non-negative integer'),
];
exports.productIdValidator = [
    (0, express_validator_1.param)('id')
        .isUUID()
        .withMessage('Invalid product ID format'),
];
