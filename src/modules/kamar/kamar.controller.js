const { validationResult } = require('express-validator');
const kamarService = require('./kamar.service');
const { successResponse, errorResponse } = require('../../utils/response');

const getAll = async (req, res, next) => {
    try {
        const { page = 1, limit = 10, search = '', asrama_id } = req.query;
        const result = await kamarService.getAllKamar(page, limit, search, asrama_id);
        return successResponse(res, result, 'Kamar retrieved successfully');
    } catch (error) {
        next(error);
    }
};

const getById = async (req, res, next) => {
    try {
        const kamar = await kamarService.getKamarById(req.params.id);
        return successResponse(res, kamar, 'Kamar retrieved successfully');
    } catch (error) {
        if (error.message === 'Kamar not found') {
            return errorResponse(res, error.message, 404);
        }
        next(error);
    }
};

const create = async (req, res, next) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return errorResponse(res, 'Validation error', 400, errors.array());
        }
        const kamar = await kamarService.createKamar(req.body);
        return successResponse(res, kamar, 'Kamar created successfully', 201);
    } catch (error) {
        next(error);
    }
};

const update = async (req, res, next) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return errorResponse(res, 'Validation error', 400, errors.array());
        }
        const kamar = await kamarService.updateKamar(req.params.id, req.body);
        return successResponse(res, kamar, 'Kamar updated successfully');
    } catch (error) {
        if (error.message === 'Kamar not found') {
            return errorResponse(res, error.message, 404);
        }
        next(error);
    }
};

const remove = async (req, res, next) => {
    try {
        await kamarService.deleteKamar(req.params.id);
        return successResponse(res, null, 'Kamar deleted successfully');
    } catch (error) {
        if (error.message === 'Kamar not found') {
            return errorResponse(res, error.message, 404);
        }
        next(error);
    }
};

module.exports = { getAll, getById, create, update, remove };
