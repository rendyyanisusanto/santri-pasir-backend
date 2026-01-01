const { validationResult } = require('express-validator');
const presensiService = require('./presensi.service');
const { successResponse, errorResponse } = require('../../utils/response');
const { Pengurus } = require('../../models');

const create = async (req, res, next) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return errorResponse(res, 'Validation error', 400, errors.array());
        }

        // Get pengurus_id by querying from database using santri_id
        const pengurus = await Pengurus.findOne({
            where: { santri_id: req.user.santri_id }
        });

        if (!pengurus) {
            return errorResponse(res, 'User tidak memiliki data pengurus', 403);
        }

        const presensi = await presensiService.createPresensi(req.body, pengurus.id);
        return successResponse(res, presensi, 'Presensi berhasil disimpan', 201);
    } catch (error) {
        if (error.message.includes('sudah ada')) {
            return errorResponse(res, error.message, 409);
        }
        if (error.message.includes('tidak boleh kosong')) {
            return errorResponse(res, error.message, 400);
        }
        next(error);
    }
};

const getById = async (req, res, next) => {
    try {
        const presensi = await presensiService.getPresensiById(req.params.id);
        return successResponse(res, presensi, 'Presensi retrieved successfully');
    } catch (error) {
        if (error.message === 'Presensi tidak ditemukan') {
            return errorResponse(res, error.message, 404);
        }
        next(error);
    }
};

const getByQuery = async (req, res, next) => {
    try {
        const { tanggal, kamar_id, presensi_setting_id } = req.query;

        if (!tanggal || !kamar_id || !presensi_setting_id) {
            return errorResponse(res, 'Parameter tanggal, kamar_id, dan presensi_setting_id wajib diisi', 400);
        }

        const presensi = await presensiService.getPresensiByFilters(tanggal, kamar_id, presensi_setting_id);

        if (!presensi) {
            // Return empty data instead of error
            return successResponse(res, null, 'Presensi tidak ditemukan');
        }

        return successResponse(res, presensi, 'Presensi retrieved successfully');
    } catch (error) {
        next(error);
    }
};

module.exports = {
    create,
    getById,
    getByQuery
};
