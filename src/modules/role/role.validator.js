const { body } = require('express-validator');

const createRoleValidator = [
    body('kode').notEmpty().withMessage('Kode wajib diisi'),
    body('nama').notEmpty().withMessage('Nama wajib diisi')
];

const updateRoleValidator = [
    body('kode').notEmpty().withMessage('Kode wajib diisi'),
    body('nama').notEmpty().withMessage('Nama wajib diisi')
];

module.exports = {
    createRoleValidator,
    updateRoleValidator
};
