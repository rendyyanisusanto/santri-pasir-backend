const { body } = require('express-validator');

const createPresensiValidator = [
    body('tanggal')
        .notEmpty()
        .withMessage('Tanggal harus diisi')
        .isDate()
        .withMessage('Format tanggal tidak valid'),

    body('presensi_setting_id')
        .notEmpty()
        .withMessage('Presensi setting harus dipilih')
        .isInt({ min: 1 })
        .withMessage('Presensi setting ID tidak valid'),

    body('kamar_id')
        .notEmpty()
        .withMessage('Kamar harus dipilih')
        .isInt({ min: 1 })
        .withMessage('Kamar ID tidak valid'),

    body('details')
        .isArray({ min: 1 })
        .withMessage('Detail presensi harus berupa array dan tidak boleh kosong'),

    body('details.*.santri_id')
        .notEmpty()
        .withMessage('Santri ID harus diisi')
        .isInt({ min: 1 })
        .withMessage('Santri ID tidak valid'),

    body('details.*.status')
        .notEmpty()
        .withMessage('Status harus diisi')
        .isIn(['HADIR', 'IZIN', 'SAKIT', 'ALPHA'])
        .withMessage('Status harus salah satu dari: HADIR, IZIN, SAKIT, ALPHA'),

    body('details.*.keterangan')
        .optional()
        .isString()
        .withMessage('Keterangan harus berupa teks')
];

module.exports = {
    createPresensiValidator
};
