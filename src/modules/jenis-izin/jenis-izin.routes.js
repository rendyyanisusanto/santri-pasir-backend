const express = require('express');
const router = express.Router();
const jenisIzinController = require('./jenis-izin.controller');
const authMiddleware = require('../../middlewares/auth.middleware');
const roleMiddleware = require('../../middlewares/role.middleware');
const ROLES = require('../../constants/roles');

// All routes require authentication
router.use(authMiddleware);

// GET routes - all authenticated users can view
router.get('/', jenisIzinController.getAll);
router.get('/:id', jenisIzinController.getById);

// POST, PUT, DELETE - only ADMIN can manage
router.post('/', roleMiddleware([ROLES.ADMIN]), jenisIzinController.create);
router.put('/:id', roleMiddleware([ROLES.ADMIN]), jenisIzinController.update);
router.delete('/:id', roleMiddleware([ROLES.ADMIN]), jenisIzinController.remove);

module.exports = router;
