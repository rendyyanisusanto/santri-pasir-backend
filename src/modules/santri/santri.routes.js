const express = require('express');
const router = express.Router();
const santriController = require('./santri.controller');
const santriValidator = require('./santri.validator');
const authMiddleware = require('../../middlewares/auth.middleware');
const roleMiddleware = require('../../middlewares/role.middleware');
const ROLES = require('../../constants/roles');
const multer = require('multer');

// Configure multer for file upload (memory storage)
const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 50 * 1024 * 1024 // 50MB limit
    }
});

// All santri routes require authentication
router.use(authMiddleware);

/**
 * GET /santri
 * Get all santri with pagination
 */
router.get('/', santriController.getAll);

/**
 * GET /santri/:id
 * Get santri by ID
 */
router.get('/:id', santriController.getById);

/**
 * POST /santri
 * Create new santri (ADMIN only)
 */
router.post(
    '/',
    roleMiddleware([ROLES.ADMIN]),
    santriValidator.createSantriValidator,
    santriController.create
);

/**
 * PUT /santri/:id
 * Update santri (ADMIN only)
 */
router.put(
    '/:id',
    roleMiddleware([ROLES.ADMIN]),
    santriValidator.updateSantriValidator,
    santriController.update
);

/**
 * DELETE /santri/:id
 * Delete santri - soft delete (ADMIN only)
 */
router.delete(
    '/:id',
    roleMiddleware([ROLES.ADMIN]),
    santriController.remove
);

/**
 * POST /santri/import/parse
 * Parse and validate import file (ADMIN only)
 */
router.post(
    '/import/parse',
    roleMiddleware([ROLES.ADMIN]),
    upload.single('file'),
    santriController.parseImport
);

/**
 * POST /santri/import/confirm
 * Confirm and save validated import data (ADMIN only)
 */
router.post(
    '/import/confirm',
    roleMiddleware([ROLES.ADMIN]),
    santriController.confirmImport
);

module.exports = router;
