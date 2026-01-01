const { validationResult } = require('express-validator');
const service = require('./asatid.service');
const { successResponse, errorResponse } = require('../../utils/response');

const getAll = async (req, res, next) => {
    try {
        const { page = 1, limit = 10, status_aktif } = req.query;
        const result = await service.getAll(page, limit, status_aktif);
        return successResponse(res, result, 'Asatid retrieved successfully');
    } catch (error) { next(error); }
};

const getById = async (req, res, next) => {
    try {
        const item = await service.getById(req.params.id);
        return successResponse(res, item, 'Asatid retrieved successfully');
    } catch (error) {
        if (error.message === 'Asatid not found') return errorResponse(res, error.message, 404);
        next(error);
    }
};

const create = async (req, res, next) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) return errorResponse(res, 'Validation error', 400, errors.array());
        const item = await service.createItem(req.body);
        return successResponse(res, item, 'Asatid created successfully', 201);
    } catch (error) { next(error); }
};

const update = async (req, res, next) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) return errorResponse(res, 'Validation error', 400, errors.array());
        const item = await service.updateItem(req.params.id, req.body);
        return successResponse(res, item, 'Asatid updated successfully');
    } catch (error) {
        if (error.message === 'Asatid not found') return errorResponse(res, error.message, 404);
        next(error);
    }
};

const remove = async (req, res, next) => {
    try {
        await service.deleteItem(req.params.id);
        return successResponse(res, null, 'Asatid deleted successfully');
    } catch (error) {
        if (error.message === 'Asatid not found') return errorResponse(res, error.message, 404);
        next(error);
    }
};

module.exports = { getAll, getById, create, update, remove };
