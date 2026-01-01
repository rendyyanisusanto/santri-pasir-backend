const express = require('express');
const router = express.Router();
const roleController = require('./role.controller');
const { createRoleValidator, updateRoleValidator } = require('./role.validator');
const authMiddleware = require('../../middlewares/auth.middleware');
const roleMiddleware = require('../../middlewares/role.middleware');
const ROLES = require('../../constants/roles');

// All routes require authentication and ADMIN role
router.use(authMiddleware);
router.use(roleMiddleware([ROLES.ADMIN]));

router.get('/', roleController.getAll);
router.get('/:id', roleController.getById);
router.post('/', createRoleValidator, roleController.create);
router.put('/:id', updateRoleValidator, roleController.update);
router.delete('/:id', roleController.remove);

module.exports = router;
