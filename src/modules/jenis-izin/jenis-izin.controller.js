const jenisIzinRepository = require('./jenis-izin.repository');
const { successResponse, errorResponse } = require('../../utils/response');

const getAll = async (req, res, next) => {
    try {
        const { is_aktif } = req.query;
        const isAktif = is_aktif === 'true' ? true : is_aktif === 'false' ? false : null;

        const jenisIzins = await jenisIzinRepository.getAllJenisIzin(isAktif);
        return successResponse(res, jenisIzins, 'Jenis izin berhasil diambil');
    } catch (error) {
        next(error);
    }
};

const getById = async (req, res, next) => {
    try {
        const jenisIzin = await jenisIzinRepository.getJenisIzinById(req.params.id);
        if (!jenisIzin) {
            return errorResponse(res, 'Jenis izin tidak ditemukan', 404);
        }
        return successResponse(res, jenisIzin, 'Jenis izin berhasil diambil');
    } catch (error) {
        next(error);
    }
};

const create = async (req, res, next) => {
    try {
        const jenisIzin = await jenisIzinRepository.createJenisIzin(req.body);
        return successResponse(res, jenisIzin, 'Jenis izin berhasil dibuat', 201);
    } catch (error) {
        next(error);
    }
};

const update = async (req, res, next) => {
    try {
        const jenisIzin = await jenisIzinRepository.updateJenisIzin(req.params.id, req.body);
        return successResponse(res, jenisIzin, 'Jenis izin berhasil diupdate');
    } catch (error) {
        if (error.message === 'Jenis izin tidak ditemukan') {
            return errorResponse(res, error.message, 404);
        }
        next(error);
    }
};

const remove = async (req, res, next) => {
    try {
        await jenisIzinRepository.deleteJenisIzin(req.params.id);
        return successResponse(res, null, 'Jenis izin berhasil dihapus');
    } catch (error) {
        if (error.message === 'Jenis izin tidak ditemukan') {
            return errorResponse(res, error.message, 404);
        }
        next(error);
    }
};

module.exports = {
    getAll,
    getById,
    create,
    update,
    remove
};
