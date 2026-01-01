const { validationResult } = require('express-validator');
const roleService = require('./role.service');

const getAll = async (req, res, next) => {
    try {
        const { page = 1, limit = 10, search = '' } = req.query;
        const result = await roleService.getAllRoles(page, limit, search);
        res.json({
            success: true,
            data: result
        });
    } catch (error) {
        next(error);
    }
};

const getById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const result = await roleService.getRoleById(id);
        if (!result) {
            return res.status(404).json({
                success: false,
                message: 'Data tidak ditemukan'
            });
        }
        res.json({
            success: true,
            data: result
        });
    } catch (error) {
        next(error);
    }
};

const create = async (req, res, next) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                message: 'Validation error',
                errors: errors.array()
            });
        }

        const result = await roleService.createRole(req.body);
        res.status(201).json({
            success: true,
            message: 'Role berhasil ditambahkan',
            data: result
        });
    } catch (error) {
        next(error);
    }
};

const update = async (req, res, next) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                message: 'Validation error',
                errors: errors.array()
            });
        }

        const { id } = req.params;
        const result = await roleService.updateRole(id, req.body);
        if (!result) {
            return res.status(404).json({
                success: false,
                message: 'Data tidak ditemukan'
            });
        }
        res.json({
            success: true,
            message: 'Role berhasil diupdate',
            data: result
        });
    } catch (error) {
        next(error);
    }
};

const remove = async (req, res, next) => {
    try {
        const { id } = req.params;
        const result = await roleService.deleteRole(id);
        if (!result) {
            return res.status(404).json({
                success: false,
                message: 'Data tidak ditemukan'
            });
        }
        res.json({
            success: true,
            message: 'Role berhasil dihapus'
        });
    } catch (error) {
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
