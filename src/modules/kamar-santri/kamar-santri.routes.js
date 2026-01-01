const express = require('express');
const router = express.Router();
const controller = require('./kamar-santri.controller');
const { createValidator, bulkCreateValidator, updateValidator } = require('./kamar-santri.validator');
const authMiddleware = require('../../middlewares/auth.middleware');
const roleMiddleware = require('../../middlewares/role.middleware');

const ROLES = require('../../constants/roles');
// All routes require authentication
router.use(authMiddleware);

// GET all kamar-santri (with filters)
router.get('/', controller.getAll);

// GET kamar-santri by ID
router.get('/:id', controller.getById);

// POST create kamar-santri (admin only)
router.post(
    '/',
    roleMiddleware([ROLES.ADMIN]),
    createValidator,
    controller.create
);

// POST bulk create kamar-santri (admin only)
router.post(
    '/bulk',
    roleMiddleware([ROLES.ADMIN]),
    bulkCreateValidator,
    controller.createBulk
);

// PUT update kamar-santri (admin only)
router.put(
    '/:id',
    roleMiddleware([ROLES.ADMIN]),
    updateValidator,
    controller.update
);

// DELETE kamar-santri (admin only)
router.delete(
    '/:id',
    roleMiddleware([ROLES.ADMIN]),
    controller.remove
);

module.exports = router;
