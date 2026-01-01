const { validationResult } = require('express-validator');
const asramaService = require('./asrama.service');
const { successResponse, errorResponse } = require('../../utils/response');

const getAll = async (req, res, next) => {
    try {
        const { page = 1, limit = 10, search = '' } = req.query;
        const result = await asramaService.getAllAsrama(page, limit, search);
        return successResponse(res, result, 'Asrama retrieved successfully');
    } catch (error) {
        next(error);
    }
};

const getById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const asrama = await asramaService.getAsramaById(id);
        return successResponse(res, asrama, 'Asrama retrieved successfully');
    } catch (error) {
        if (error.message === 'Asrama not found') {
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

        const asrama = await asramaService.createAsrama(req.body);
        return successResponse(res, asrama, 'Asrama created successfully', 201);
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

        const { id } = req.params;
        const asrama = await asramaService.updateAsrama(id, req.body);
        return successResponse(res, asrama, 'Asrama updated successfully');
    } catch (error) {
        if (error.message === 'Asrama not found') {
            return errorResponse(res, error.message, 404);
        }
        next(error);
    }
};

const remove = async (req, res, next) => {
    try {
        const { id } = req.params;
        await asramaService.deleteAsrama(id);
        return successResponse(res, null, 'Asrama deleted successfully');
    } catch (error) {
        if (error.message === 'Asrama not found') {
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
