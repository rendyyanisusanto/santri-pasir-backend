const { body } = require('express-validator');

const createAsramaValidator = [
    body('kode')
        .notEmpty()
        .withMessage('Kode is required')
        .trim(),
    body('nama')
        .notEmpty()
        .withMessage('Nama is required')
        .trim()
];

const updateAsramaValidator = [
    body('kode')
        .optional()
        .trim(),
    body('nama')
        .optional()
        .notEmpty()
        .withMessage('Nama cannot be empty')
        .trim()
];

module.exports = {
    createAsramaValidator,
    updateAsramaValidator
};
