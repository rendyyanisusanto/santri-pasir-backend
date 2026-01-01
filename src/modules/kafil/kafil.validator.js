const { body } = require('express-validator');
const createValidator = [
    body('santri_id').notEmpty().withMessage('Santri ID is required').isInt(),
    body('status_aktif').optional().isBoolean()
];
const updateValidator = [
    body('status_aktif').optional().isBoolean()
];
module.exports = { createValidator, updateValidator };
