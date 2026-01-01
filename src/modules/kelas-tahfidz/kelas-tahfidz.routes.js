const express = require('express');
const router = express.Router();
const controller = require('./kelas-tahfidz.controller');
const validator = require('./kelas-tahfidz.validator');
const authMiddleware = require('../../middlewares/auth.middleware');
const roleMiddleware = require('../../middlewares/role.middleware');
const ROLES = require('../../constants/roles');

router.use(authMiddleware);
router.get('/', controller.getAll);
router.get('/:id', controller.getById);
router.post('/', roleMiddleware([ROLES.ADMIN]), validator.createValidator, controller.create);
router.put('/:id', roleMiddleware([ROLES.ADMIN]), validator.updateValidator, controller.update);
router.delete('/:id', roleMiddleware([ROLES.ADMIN]), controller.remove);

module.exports = router;
