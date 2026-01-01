const { validationResult } = require('express-validator');
const service = require('./kamar-santri.service');
const { successResponse, errorResponse } = require('../../utils/response');

const getAll = async (req, res, next) => {
    try {
        const { page = 1, limit = 10, santri_id, kamar_id, tahun } = req.query;

        const filters = {};
        if (santri_id) filters.santri_id = santri_id;
        if (kamar_id) filters.kamar_id = kamar_id;
        if (tahun) filters.tahun = tahun;

        const result = await service.getAll(page, limit, filters);
        return successResponse(res, result, 'Kamar Santri retrieved successfully');
    } catch (error) {
        next(error);
    }
};

const getById = async (req, res, next) => {
    try {
        const item = await service.getById(req.params.id);
        return successResponse(res, item, 'Kamar Santri retrieved successfully');
    } catch (error) {
        if (error.message === 'Kamar Santri not found') {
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

        const item = await service.createItem(req.body);
        return successResponse(res, item, 'Kamar Santri created successfully', 201);
    } catch (error) {
        if (error.message.includes('sudah ditugaskan')) {
            return errorResponse(res, error.message, 400);
        }
        next(error);
    }
};

const createBulk = async (req, res, next) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return errorResponse(res, 'Validation error', 400, errors.array());
        }

        const items = await service.createBulkItems(req.body.items);
        return successResponse(res, items, 'Kamar Santri bulk created successfully', 201);
    } catch (error) {
        if (error.message.includes('sudah ditugaskan') || error.message.includes('duplikat')) {
            return errorResponse(res, error.message, 400);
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

        const item = await service.updateItem(req.params.id, req.body);
        return successResponse(res, item, 'Kamar Santri updated successfully');
    } catch (error) {
        if (error.message === 'Kamar Santri not found') {
            return errorResponse(res, error.message, 404);
        }
        if (error.message.includes('sudah ditugaskan')) {
            return errorResponse(res, error.message, 400);
        }
        next(error);
    }
};

const remove = async (req, res, next) => {
    try {
        await service.deleteItem(req.params.id);
        return successResponse(res, null, 'Kamar Santri deleted successfully');
    } catch (error) {
        if (error.message === 'Kamar Santri not found') {
            return errorResponse(res, error.message, 404);
        }
        next(error);
    }
};

module.exports = { getAll, getById, create, createBulk, update, remove };
