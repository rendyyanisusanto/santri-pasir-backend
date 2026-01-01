const express = require('express');
const router = express.Router();
const izinSantriController = require('./izin-santri.controller');
const izinSantriValidator = require('./izin-santri.validator');
const authMiddleware = require('../../middlewares/auth.middleware');
const roleMiddleware = require('../../middlewares/role.middleware');
const ROLES = require('../../constants/roles');

// All routes require authentication
router.use(authMiddleware);

// GET routes - different roles have different access via service layer
router.get('/',
    roleMiddleware([ROLES.ADMIN, ROLES.ASRAMA, ROLES.PAU, ROLES.KETUA_KAMAR]),
    izinSantriController.getList
);

router.get('/:id',
    roleMiddleware([ROLES.ADMIN, ROLES.ASRAMA, ROLES.PAU, ROLES.KETUA_KAMAR]),
    izinSantriController.getById
);

// POST - Create izin (all permitted roles can create)
router.post('/',
    roleMiddleware([ROLES.ADMIN, ROLES.ASRAMA, ROLES.PAU, ROLES.KETUA_KAMAR]),
    izinSantriValidator.createIzinValidator,
    izinSantriController.create
);

// PATCH - Update status (approve/reject) - only ADMIN, ASRAMA, PAU
router.patch('/:id/status',
    roleMiddleware([ROLES.ADMIN, ROLES.ASRAMA, ROLES.PAU]),
    izinSantriValidator.updateStatusValidator,
    izinSantriController.updateStatus
);

// PUT - Update izin details
router.put('/:id',
    roleMiddleware([ROLES.ADMIN, ROLES.ASRAMA, ROLES.PAU, ROLES.KETUA_KAMAR]),
    izinSantriValidator.updateIzinValidator,
    izinSantriController.update
);

// DELETE - Delete izin
router.delete('/:id',
    roleMiddleware([ROLES.ADMIN, ROLES.ASRAMA, ROLES.PAU]),
    izinSantriController.remove
);

module.exports = router;
