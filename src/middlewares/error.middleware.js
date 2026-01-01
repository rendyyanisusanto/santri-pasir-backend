const { errorResponse } = require('../utils/response');

/**
 * Global error handling middleware
 */
const errorMiddleware = (err, req, res, next) => {
    console.error('Error:', err);

    // Sequelize validation errors
    if (err.name === 'SequelizeValidationError') {
        const errors = err.errors.map(e => ({
            field: e.path,
            message: e.message
        }));
        return errorResponse(res, 'Validation error', 400, errors);
    }

    // Sequelize unique constraint errors
    if (err.name === 'SequelizeUniqueConstraintError') {
        const errors = err.errors.map(e => ({
            field: e.path,
            message: `${e.path} must be unique`
        }));
        return errorResponse(res, 'Duplicate entry', 400, errors);
    }

    // Sequelize foreign key constraint errors
    if (err.name === 'SequelizeForeignKeyConstraintError') {
        return errorResponse(res, 'Invalid reference', 400);
    }

    // Default error
    const statusCode = err.statusCode || 500;
    const message = err.message || 'Internal server error';

    return errorResponse(res, message, statusCode);
};

module.exports = errorMiddleware;
