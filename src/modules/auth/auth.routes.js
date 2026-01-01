const express = require('express');
const router = express.Router();
const authController = require('./auth.controller');
const authValidator = require('./auth.validator');
const authMiddleware = require('../../middlewares/auth.middleware');

/**
 * POST /auth/login
 * Login user
 */
router.post('/login', authValidator.loginValidator, authController.login);

/**
 * POST /auth/refresh
 * Refresh access token
 */
router.post('/refresh', authValidator.refreshValidator, authController.refreshToken);

/**
 * POST /auth/logout
 * Logout user (requires authentication)
 */
router.post('/logout', authMiddleware, authController.logout);

module.exports = router;
