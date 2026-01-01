const { body } = require('express-validator');

const createPresensiSettingValidator = [
    body('kode').notEmpty().withMessage('Kode wajib diisi'),
    body('nama').notEmpty().withMessage('Nama wajib diisi'),
    body('jam_mulai').optional({ checkFalsy: true }).matches(/^([01]\d|2[0-3]):([0-5]\d)(:[0-5]\d)?$/).withMessage('Format jam_mulai harus HH:MM atau HH:MM:SS'),
    body('jam_selesai').optional({ checkFalsy: true }).matches(/^([01]\d|2[0-3]):([0-5]\d)(:[0-5]\d)?$/).withMessage('Format jam_selesai harus HH:MM atau HH:MM:SS'),
    body('is_aktif').optional().isBoolean().withMessage('is_aktif harus boolean')
];

const updatePresensiSettingValidator = [
    body('kode').optional().notEmpty().withMessage('Kode tidak boleh kosong'),
    body('nama').optional().notEmpty().withMessage('Nama tidak boleh kosong'),
    body('jam_mulai').optional({ checkFalsy: true }).matches(/^([01]\d|2[0-3]):([0-5]\d)(:[0-5]\d)?$/).withMessage('Format jam_mulai harus HH:MM atau HH:MM:SS'),
    body('jam_selesai').optional({ checkFalsy: true }).matches(/^([01]\d|2[0-3]):([0-5]\d)(:[0-5]\d)?$/).withMessage('Format jam_selesai harus HH:MM atau HH:MM:SS'),
    body('is_aktif').optional().isBoolean().withMessage('is_aktif harus boolean')
];

module.exports = {
    createPresensiSettingValidator,
    updatePresensiSettingValidator
};
