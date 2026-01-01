const { validationResult } = require('express-validator');
const authService = require('./auth.service');
const { successResponse, errorResponse } = require('../../utils/response');

/**
 * Login controller
 */
const login = async (req, res, next) => {
    try {
        // Validate input
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return errorResponse(res, 'Validation error', 400, errors.array());
        }

        const { username, password } = req.body;

        // Call service
        const result = await authService.login(username, password);

        return successResponse(res, result, 'Login successful');
    } catch (error) {
        if (error.message === 'Invalid credentials' || error.message === 'User account is inactive') {
            return errorResponse(res, error.message, 401);
        }
        next(error);
    }
};

/**
 * Refresh token controller
 */
const refreshToken = async (req, res, next) => {
    try {
        // Validate input
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return errorResponse(res, 'Validation error', 400, errors.array());
        }

        const { refreshToken } = req.body;

        // Call service
        const result = await authService.refresh(refreshToken);

        return successResponse(res, result, 'Token refreshed successfully');
    } catch (error) {
        if (error.message.includes('refresh token')) {
            return errorResponse(res, error.message, 401);
        }
        if (error.message.includes('User not found')) {
            return errorResponse(res, error.message, 401);
        }
        next(error);
    }
};

/**
 * Logout controller
 */
const logout = async (req, res, next) => {
    try {
        const { refreshToken } = req.body;
        const userId = req.user.id;

        if (!refreshToken) {
            return errorResponse(res, 'Refresh token is required', 400);
        }

        // Call service
        await authService.logout(userId, refreshToken);

        return successResponse(res, null, 'Logout successful');
    } catch (error) {
        next(error);
    }
};

module.exports = {
    login,
    refreshToken,
    logout
};
