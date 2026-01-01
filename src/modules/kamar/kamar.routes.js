const express = require('express');
const router = express.Router();
const kamarController = require('./kamar.controller');
const kamarValidator = require('./kamar.validator');
const authMiddleware = require('../../middlewares/auth.middleware');
const roleMiddleware = require('../../middlewares/role.middleware');
const ROLES = require('../../constants/roles');

router.use(authMiddleware);

router.get('/', kamarController.getAll);
router.get('/:id', kamarController.getById);
router.post('/', roleMiddleware([ROLES.ADMIN]), kamarValidator.createKamarValidator, kamarController.create);
router.put('/:id', roleMiddleware([ROLES.ADMIN]), kamarValidator.updateKamarValidator, kamarController.update);
router.delete('/:id', roleMiddleware([ROLES.ADMIN]), kamarController.remove);

module.exports = router;
