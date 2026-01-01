const { errorResponse } = require('../utils/response');

/**
 * Role-based access control middleware
 * @param {Array<String>} allowedRoles - Array of role codes that are allowed
 * @returns {Function} Express middleware
 */
const roleMiddleware = (allowedRoles) => {
    return (req, res, next) => {
        // Check if user is authenticated
        if (!req.user) {
            return errorResponse(res, 'Unauthorized', 401);
        }

        // Check if user has any of the allowed roles
        const userRoles = req.user.roles || [];
        const hasRole = allowedRoles.some(role => userRoles.includes(role));

        if (!hasRole) {
            return errorResponse(
                res,
                'Forbidden: Insufficient permissions',
                403
            );
        }

        next();
    };
};

module.exports = roleMiddleware;
