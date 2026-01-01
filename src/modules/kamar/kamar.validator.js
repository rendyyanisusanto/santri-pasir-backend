const { body } = require('express-validator');

const createKamarValidator = [
    body('kode').notEmpty().withMessage('Kode is required').trim(),
    body('nama').notEmpty().withMessage('Nama is required').trim(),
    body('asrama_id').notEmpty().withMessage('Asrama ID is required').isInt()
];

const updateKamarValidator = [
    body('kode').optional().trim(),
    body('nama').optional().notEmpty().withMessage('Nama cannot be empty').trim(),
    body('asrama_id').optional().isInt()
];

module.exports = { createKamarValidator, updateKamarValidator };
