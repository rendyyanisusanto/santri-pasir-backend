const express = require('express');
const router = express.Router();
const asramaController = require('./asrama.controller');
const asramaValidator = require('./asrama.validator');
const authMiddleware = require('../../middlewares/auth.middleware');
const roleMiddleware = require('../../middlewares/role.middleware');
const ROLES = require('../../constants/roles');

router.use(authMiddleware);

router.get('/', asramaController.getAll);
router.get('/:id', asramaController.getById);

router.post(
    '/',
    roleMiddleware([ROLES.ADMIN]),
    asramaValidator.createAsramaValidator,
    asramaController.create
);

router.put(
    '/:id',
    roleMiddleware([ROLES.ADMIN]),
    asramaValidator.updateAsramaValidator,
    asramaController.update
);

router.delete(
    '/:id',
    roleMiddleware([ROLES.ADMIN]),
    asramaController.remove
);

module.exports = router;
