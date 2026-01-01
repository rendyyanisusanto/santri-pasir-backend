const { body } = require('express-validator');

const loginValidator = [
    body('username')
        .notEmpty()
        .withMessage('Username is required')
        .trim(),
    body('password')
        .notEmpty()
        .withMessage('Password is required')
];

const refreshValidator = [
    body('refreshToken')
        .notEmpty()
        .withMessage('Refresh token is required')
];

module.exports = {
    loginValidator,
    refreshValidator
};
