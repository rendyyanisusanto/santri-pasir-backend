const { validationResult } = require('express-validator');
const santriService = require('./santri.service');
const { successResponse, errorResponse } = require('../../utils/response');

/**
 * Get all santri
 */
const getAll = async (req, res, next) => {
    try {
        const { page = 1, limit = 10, search = '', kamar_id, check_date } = req.query;

        console.log('🔍 Backend received query params:', req.query);
        console.log('🏠 Kamar ID:', kamar_id);
        console.log('📅 Check Date:', check_date);
        console.log('📊 Calling service with:', { page, limit, search, kamar_id, check_date });

        const result = await santriService.getAllSantri(page, limit, search, kamar_id, req.user, check_date);

        console.log('✅ Result count:', result.total);

        return successResponse(res, result, 'Santri retrieved successfully');
    } catch (error) {
        next(error);
    }
};

/**
 * Get santri by ID
 */
const getById = async (req, res, next) => {
    try {
        const { id } = req.params;

        const santri = await santriService.getSantriById(id);

        return successResponse(res, santri, 'Santri retrieved successfully');
    } catch (error) {
        if (error.message === 'Santri not found') {
            return errorResponse(res, error.message, 404);
        }
        next(error);
    }
};

/**
 * Create new santri
 */
const create = async (req, res, next) => {
    try {
        // Validate input
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return errorResponse(res, 'Validation error', 400, errors.array());
        }

        // Sanitize data - convert empty strings to null for dates and numbers
        const sanitizedData = {
            ...req.body,
            tanggal_lahir: req.body.tanggal_lahir || null,
            tanggal_masuk: req.body.tanggal_masuk || null,
            anak_ke: req.body.anak_ke || null,
            jumlah_saudara: req.body.jumlah_saudara || null
        };

        const userId = req.user.id;
        const santri = await santriService.createSantri(sanitizedData, userId);

        return successResponse(res, santri, 'Santri created successfully', 201);
    } catch (error) {
        next(error);
    }
};

/**
 * Update santri
 */
const update = async (req, res, next) => {
    try {
        // Validate input
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return errorResponse(res, 'Validation error', 400, errors.array());
        }

        const { id } = req.params;
        const userId = req.user.id;

        // Sanitize data - convert empty strings to null for dates and numbers
        const sanitizedData = {
            ...req.body,
            tanggal_lahir: req.body.tanggal_lahir || null,
            tanggal_masuk: req.body.tanggal_masuk || null,
            anak_ke: req.body.anak_ke || null,
            jumlah_saudara: req.body.jumlah_saudara || null
        };

        const santri = await santriService.updateSantri(id, sanitizedData, userId);

        return successResponse(res, santri, 'Santri updated successfully');
    } catch (error) {
        if (error.message === 'Santri not found') {
            return errorResponse(res, error.message, 404);
        }
        next(error);
    }
};

/**
 * Delete santri (soft delete)
 */
const remove = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { reason = '' } = req.body;
        const userId = req.user.id;

        await santriService.deleteSantri(id, userId, reason);

        return successResponse(res, null, 'Santri deleted successfully');
    } catch (error) {
        if (error.message === 'Santri not found') {
            return errorResponse(res, error.message, 404);
        }
        next(error);
    }
};

/**
 * Parse import file and validate
 */
const parseImport = async (req, res, next) => {
    try {
        if (!req.file) {
            return errorResponse(res, 'File tidak ditemukan', 400);
        }

        const { buffer, originalname } = req.file;

        // Validate file extension
        const validExtensions = ['.xlsx', '.xls', '.csv'];
        const fileExtension = originalname.substring(originalname.lastIndexOf('.')).toLowerCase();

        if (!validExtensions.includes(fileExtension)) {
            return errorResponse(res, 'Format file harus Excel (.xlsx, .xls) atau CSV (.csv)', 400);
        }

        const result = await santriService.parseAndValidateImport(buffer, originalname);

        return successResponse(res, result, 'File berhasil diparse dan divalidasi');
    } catch (error) {
        console.error('Error parsing import:', error);
        next(error);
    }
};

/**
 * Confirm and save import data
 */
const confirmImport = async (req, res, next) => {
    try {
        const { rows } = req.body;

        if (!rows || !Array.isArray(rows)) {
            return errorResponse(res, 'Data rows tidak valid', 400);
        }

        const userId = req.user.id;
        const result = await santriService.bulkCreateSantri(rows, userId);

        return successResponse(
            res,
            { count: result.length },
            `Berhasil mengimport ${result.length} data santri`,
            201
        );
    } catch (error) {
        console.error('Error confirming import:', error);
        if (error.message === 'Tidak ada data valid untuk diimport') {
            return errorResponse(res, error.message, 400);
        }
        next(error);
    }
};

module.exports = {
    getAll,
    getById,
    create,
    update,
    remove,
    parseImport,
    confirmImport
};
