const express = require('express');
const router = express.Router();
const userController = require('./user.controller');
const { createUserValidator, updateUserValidator } = require('./user.validator');
const authMiddleware = require('../../middlewares/auth.middleware');
const roleMiddleware = require('../../middlewares/role.middleware');
const ROLES = require('../../constants/roles');

// All routes require authentication and ADMIN role
router.use(authMiddleware);
router.use(roleMiddleware([ROLES.ADMIN]));

router.get('/', userController.getAll);
router.get('/:id', userController.getById);
router.post('/', createUserValidator, userController.create);
router.put('/:id', updateUserValidator, userController.update);
router.delete('/:id', userController.remove);

module.exports = router;
