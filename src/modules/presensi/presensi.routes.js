const express = require('express');
const router = express.Router();
const presensiController = require('./presensi.controller');
const presensiValidator = require('./presensi.validator');
const authMiddleware = require('../../middlewares/auth.middleware');
const roleMiddleware = require('../../middlewares/role.middleware');
const ROLES = require('../../constants/roles');

// All routes require authentication
router.use(authMiddleware);

// Get presensi by query filters (tanggal, kamar_id, presensi_setting_id)
router.get(
    '/',
    roleMiddleware([ROLES.KETUA_KAMAR, ROLES.ASRAMA]),
    presensiController.getByQuery
);

// Create new presensi - only KETUA_KAMAR and ASRAMA can create
router.post(
    '/',
    roleMiddleware([ROLES.KETUA_KAMAR, ROLES.ASRAMA]),
    presensiValidator.createPresensiValidator,
    presensiController.create
);

// Get presensi by ID
router.get('/:id', presensiController.getById);

module.exports = router;
