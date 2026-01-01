const { verifyAccessToken } = require('../utils/token');
const { errorResponse } = require('../utils/response');
const db = require('../models');

/**
 * Authentication middleware
 * Verifies JWT access token and attaches user to request
 */
const authMiddleware = async (req, res, next) => {
    try {
        // Get token from Authorization header
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return errorResponse(res, 'No token provided', 401);
        }

        const token = authHeader.substring(7); // Remove 'Bearer ' prefix

        // Verify token
        const decoded = verifyAccessToken(token);

        // Get user from database
        const user = await db.User.findByPk(decoded.id, {
            include: [
                {
                    model: db.Role,
                    as: 'roles',
                    through: { attributes: [] }
                }
            ]
        });

        if (!user) {
            return errorResponse(res, 'User not found', 401);
        }

        if (!user.is_active) {
            return errorResponse(res, 'User is inactive', 403);
        }

        // Attach user to request
        req.user = {
            id: user.id,
            username: user.username,
            email: user.email,
            santri_id: user.santri_id,
            roles: user.roles.map(role => role.kode)
        };

        next();
    } catch (error) {
        if (error.name === 'JsonWebTokenError') {
            return errorResponse(res, 'Invalid token', 401);
        }
        if (error.name === 'TokenExpiredError') {
            return errorResponse(res, 'Token expired', 401);
        }
        return errorResponse(res, 'Authentication failed', 401);
    }
};

module.exports = authMiddleware;
