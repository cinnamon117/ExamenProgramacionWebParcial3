import { body } from "express-validator";

export const createOfferValidator = [
    // trim() va después de isString(): el controlador recibe el nombre ya sin espacios
    body('name')
        .isString().withMessage('name must be a string').bail()
        .trim()
        .isLength({ min: 1, max: 255 }).withMessage('name must be between 1 and 255 characters'),
    // Solo número entero real de 1 a 100 (rechaza 0, 101, 10.5, "abc", arreglos, null)
    body('discountPercentage')
        .custom((value) => typeof value === 'number' && Number.isInteger(value) && value >= 1 && value <= 100)
        .withMessage('discountPercentage must be an integer between 1 and 100'),
];
