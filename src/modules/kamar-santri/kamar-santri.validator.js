const { body } = require('express-validator');

const createValidator = [
    body('santri_id')
        .notEmpty().withMessage('Santri ID is required')
        .isInt({ min: 1 }).withMessage('Santri ID must be a positive integer'),
    body('kamar_id')
        .notEmpty().withMessage('Kamar ID is required')
        .isInt({ min: 1 }).withMessage('Kamar ID must be a positive integer'),
    body('tahun')
        .notEmpty().withMessage('Tahun is required')
        .isInt({ min: 2000, max: 2100 }).withMessage('Tahun must be a valid year')
];

const bulkCreateValidator = [
    body('items')
        .isArray({ min: 1 }).withMessage('Items must be a non-empty array'),
    body('items.*.santri_id')
        .notEmpty().withMessage('Santri ID is required')
        .isInt({ min: 1 }).withMessage('Santri ID must be a positive integer'),
    body('items.*.kamar_id')
        .notEmpty().withMessage('Kamar ID is required')
        .isInt({ min: 1 }).withMessage('Kamar ID must be a positive integer'),
    body('items.*.tahun')
        .notEmpty().withMessage('Tahun is required')
        .isInt({ min: 2000, max: 2100 }).withMessage('Tahun must be a valid year')
];

const updateValidator = [
    body('santri_id')
        .optional()
        .isInt({ min: 1 }).withMessage('Santri ID must be a positive integer'),
    body('kamar_id')
        .optional()
        .isInt({ min: 1 }).withMessage('Kamar ID must be a positive integer'),
    body('tahun')
        .optional()
        .isInt({ min: 2000, max: 2100 }).withMessage('Tahun must be a valid year')
];

module.exports = {
    createValidator,
    bulkCreateValidator,
    updateValidator
};
