const { validationResult } = require('express-validator');
const izinSantriService = require('./izin-santri.service');
const { successResponse, errorResponse } = require('../../utils/response');

const create = async (req, res, next) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return errorResponse(res, 'Validation error', 400, errors.array());
        }

        const userId = req.user.santri_id;
        const userRoles = req.user.roles || [];

        const izin = await izinSantriService.createIzin(req.body, userId, userRoles);
        return successResponse(res, izin, 'Izin berhasil dibuat', 201);
    } catch (error) {
        next(error);
    }
};

const getList = async (req, res, next) => {
    try {
        const { santri_id, kamar_id, status, jenis_izin_id, tanggal_dari, tanggal_sampai, page, limit } = req.query;

        const filters = { santri_id, kamar_id, status, jenis_izin_id, tanggal_dari, tanggal_sampai };
        const pagination = { page, limit };

        const userId = req.user.santri_id;
        const userRoles = req.user.roles || [];

        const result = await izinSantriService.getIzinList(filters, pagination, userId, userRoles);
        return successResponse(res, result, 'Daftar izin berhasil diambil');
    } catch (error) {
        next(error);
    }
};

const getById = async (req, res, next) => {
    try {
        const userId = req.user.santri_id;
        const userRoles = req.user.roles || [];

        const izin = await izinSantriService.getIzinById(req.params.id, userId, userRoles);
        return successResponse(res, izin, 'Izin berhasil diambil');
    } catch (error) {
        if (error.message === 'Izin tidak ditemukan' || error.message === 'Tidak memiliki akses ke izin ini') {
            return errorResponse(res, error.message, 404);
        }
        next(error);
    }
};

const updateStatus = async (req, res, next) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return errorResponse(res, 'Validation error', 400, errors.array());
        }

        const { status } = req.body;
        const userId = req.user.santri_id;
        const userRoles = req.user.roles || [];

        const izin = await izinSantriService.updateIzinStatus(req.params.id, status, userId, userRoles);
        return successResponse(res, izin, 'Status izin berhasil diupdate');
    } catch (error) {
        if (error.message.includes('Tidak memiliki akses') || error.message === 'Status tidak valid') {
            return errorResponse(res, error.message, 403);
        }
        if (error.message === 'Izin tidak ditemukan') {
            return errorResponse(res, error.message, 404);
        }
        next(error);
    }
};

const update = async (req, res, next) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return errorResponse(res, 'Validation error', 400, errors.array());
        }

        const userId = req.user.santri_id;
        const userRoles = req.user.roles || [];

        const izin = await izinSantriService.updateIzin(req.params.id, req.body, userId, userRoles);
        return successResponse(res, izin, 'Izin berhasil diupdate');
    } catch (error) {
        if (error.message === 'Tidak dapat mengubah izin yang sudah diproses') {
            return errorResponse(res, error.message, 403);
        }
        if (error.message === 'Izin tidak ditemukan') {
            return errorResponse(res, error.message, 404);
        }
        next(error);
    }
};

const remove = async (req, res, next) => {
    try {
        const userId = req.user.santri_id;
        const userRoles = req.user.roles || [];

        await izinSantriService.deleteIzin(req.params.id, userId, userRoles);
        return successResponse(res, null, 'Izin berhasil dihapus');
    } catch (error) {
        if (error.message === 'Tidak dapat menghapus izin yang sudah diproses') {
            return errorResponse(res, error.message, 403);
        }
        if (error.message === 'Izin tidak ditemukan') {
            return errorResponse(res, error.message, 404);
        }
        next(error);
    }
};

module.exports = {
    create,
    getList,
    getById,
    updateStatus,
    update,
    remove
};
