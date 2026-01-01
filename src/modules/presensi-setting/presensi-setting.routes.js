const express = require('express');
const router = express.Router();
const presensiSettingController = require('./presensi-setting.controller');
const { createPresensiSettingValidator, updatePresensiSettingValidator } = require('./presensi-setting.validator');
const authMiddleware = require('../../middlewares/auth.middleware');
const roleMiddleware = require('../../middlewares/role.middleware');
const ROLES = require('../../constants/roles');

// All routes require authentication
router.use(authMiddleware);

// GET routes - allow KETUA_KAMAR and ASRAMA to read settings for presensi
router.get('/', roleMiddleware([ROLES.ADMIN, ROLES.KETUA_KAMAR, ROLES.ASRAMA]), presensiSettingController.getAll);
router.get('/:id', roleMiddleware([ROLES.ADMIN, ROLES.KETUA_KAMAR, ROLES.ASRAMA]), presensiSettingController.getById);

// Write routes - only ADMIN
router.post('/', roleMiddleware([ROLES.ADMIN]), createPresensiSettingValidator, presensiSettingController.create);
router.put('/:id', roleMiddleware([ROLES.ADMIN]), updatePresensiSettingValidator, presensiSettingController.update);
router.delete('/:id', roleMiddleware([ROLES.ADMIN]), presensiSettingController.remove);

module.exports = router;
