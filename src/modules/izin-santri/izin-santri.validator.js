const { body } = require('express-validator');

const createIzinValidator = [
    body('santri_id')
        .isInt()
        .withMessage('Santri ID harus berupa angka'),
    body('jenis_izin_id')
        .isInt()
        .withMessage('Jenis izin ID harus berupa angka'),
    body('tanggal_keluar')
        .isISO8601()
        .withMessage('Tanggal keluar harus berupa tanggal yang valid'),
    body('tanggal_kembali')
        .optional()
        .isISO8601()
        .withMessage('Tanggal kembali harus berupa tanggal yang valid'),
    body('alasan')
        .optional()
        .isString()
        .withMessage('Alasan harus berupa teks')
];

const updateIzinValidator = [
    body('jenis_izin_id')
        .optional()
        .isInt()
        .withMessage('Jenis izin ID harus berupa angka'),
    body('tanggal_keluar')
        .optional()
        .isISO8601()
        .withMessage('Tanggal keluar harus berupa tanggal yang valid'),
    body('tanggal_kembali')
        .optional()
        .isISO8601()
        .withMessage('Tanggal kembali harus berupa tanggal yang valid'),
    body('alasan')
        .optional()
        .isString()
        .withMessage('Alasan harus berupa teks')
];

const updateStatusValidator = [
    body('status')
        .isIn(['DISETUJUI', 'DITOLAK', 'SELESAI'])
        .withMessage('Status harus salah satu dari: DISETUJUI, DITOLAK, SELESAI')
];

module.exports = {
    createIzinValidator,
    updateIzinValidator,
    updateStatusValidator
};
