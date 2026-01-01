const { body } = require('express-validator');

const createUserValidator = [
    body('username').notEmpty().withMessage('Username wajib diisi')
        .isLength({ min: 3 }).withMessage('Username minimal 3 karakter'),
    body('password').notEmpty().withMessage('Password wajib diisi')
        .isLength({ min: 6 }).withMessage('Password minimal 6 karakter'),
    body('email').optional().isEmail().withMessage('Format email tidak valid'),
    body('roleIds').optional().isArray().withMessage('Role harus berupa array'),
    body('santri_id').optional({ nullable: true }).isInt().withMessage('Santri ID harus berupa angka')
];

const updateUserValidator = [
    body('username').optional().isLength({ min: 3 }).withMessage('Username minimal 3 karakter'),
    body('password').optional().isLength({ min: 6 }).withMessage('Password minimal 6 karakter'),
    body('email').optional().isEmail().withMessage('Format email tidak valid'),
    body('roleIds').optional().isArray().withMessage('Role harus berupa array'),
    body('santri_id').optional({ nullable: true }).isInt().withMessage('Santri ID harus berupa angka')
];

module.exports = {
    createUserValidator,
    updateUserValidator
};
