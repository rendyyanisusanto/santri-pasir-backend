/**
 * Soft delete middleware
 * Adds deleted_by and delete_reason to the soft delete operation
 */
const softDeleteMiddleware = (req, res, next) => {
    /**
     * Helper to perform soft delete with audit
     * @param {Object} model - Sequelize model instance
     * @param {String} reason - Reason for deletion
     */
    req.softDelete = async (model, reason = '') => {
        const userId = req.user ? req.user.id : null;

        return await model.update({
            deleted_by: userId,
            delete_reason: reason,
            deleted_at: new Date()
        });
    };

    next();
};

module.exports = softDeleteMiddleware;
