const { body } = require('express-validator');

const createSantriValidator = [
    body('nip')
        .notEmpty()
        .withMessage('NIP is required')
        .trim(),
    body('nama')
        .notEmpty()
        .withMessage('Nama is required')
        .trim(),
    body('jenis_kelamin')
        .notEmpty()
        .withMessage('Jenis kelamin is required')
        .isIn(['L', 'P'])
        .withMessage('Jenis kelamin must be L or P'),
    body('nis')
        .optional({ checkFalsy: true })
        .trim(),
    body('tanggal_lahir')
        .optional({ checkFalsy: true })
        .isISO8601()
        .withMessage('Invalid date format'),
    body('tanggal_masuk')
        .optional({ checkFalsy: true })
        .isISO8601()
        .withMessage('Invalid date format'),
    body('anak_ke')
        .optional({ checkFalsy: true })
        .isInt({ min: 1 })
        .withMessage('Anak ke must be a positive integer'),
    body('jumlah_saudara')
        .optional({ checkFalsy: true })
        .isInt({ min: 0 })
        .withMessage('Jumlah saudara must be a non-negative integer')
];

const updateSantriValidator = [
    body('nip')
        .optional({ checkFalsy: true })
        .trim(),
    body('nis')
        .optional({ checkFalsy: true })
        .trim(),
    body('nama')
        .optional({ checkFalsy: true })
        .notEmpty()
        .withMessage('Nama cannot be empty')
        .trim(),
    body('jenis_kelamin')
        .optional({ checkFalsy: true })
        .isIn(['L', 'P'])
        .withMessage('Jenis kelamin must be L or P'),
    body('tanggal_lahir')
        .optional({ checkFalsy: true })
        .isISO8601()
        .withMessage('Invalid date format'),
    body('tanggal_masuk')
        .optional({ checkFalsy: true })
        .isISO8601()
        .withMessage('Invalid date format'),
    body('anak_ke')
        .optional({ checkFalsy: true })
        .isInt({ min: 1 })
        .withMessage('Anak ke must be a positive integer'),
    body('jumlah_saudara')
        .optional({ checkFalsy: true })
        .isInt({ min: 0 })
        .withMessage('Jumlah saudara must be a non-negative integer')
];

module.exports = {
    createSantriValidator,
    updateSantriValidator
};
