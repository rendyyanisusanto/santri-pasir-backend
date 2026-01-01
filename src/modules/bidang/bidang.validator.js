// Bidang Module
const { body } = require('express-validator');
const createValidator = [
    body('kode').notEmpty().withMessage('Kode is required').trim(),
    body('nama').notEmpty().withMessage('Nama is required').trim(),
    body('scope_type')
        .notEmpty().withMessage('Scope type is required')
        .isIn(['NONE', 'KAMAR', 'ASRAMA']).withMessage('Scope type must be NONE, KAMAR, or ASRAMA')
];
const updateValidator = [
    body('kode').optional().trim(),
    body('nama').optional().notEmpty().withMessage('Nama cannot be empty').trim(),
    body('scope_type')
        .optional()
        .isIn(['NONE', 'KAMAR', 'ASRAMA']).withMessage('Scope type must be NONE, KAMAR, or ASRAMA')
];
module.exports = { createValidator, updateValidator };
