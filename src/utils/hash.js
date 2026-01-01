const bcrypt = require('bcrypt');

const SALT_ROUNDS = 10;

/**
 * Hash a password
 * @param {String} password - Plain text password
 * @returns {Promise<String>} Hashed password
 */
const hashPassword = async (password) => {
    return await bcrypt.hash(password, SALT_ROUNDS);
};

/**
 * Compare password with hash
 * @param {String} password - Plain text password
 * @param {String} hashedPassword - Hashed password
 * @returns {Promise<Boolean>} True if match, false otherwise
 */
const comparePassword = async (password, hashedPassword) => {
    return await bcrypt.compare(password, hashedPassword);
};

/**
 * Hash a token (for refresh tokens)
 * @param {String} token - Token to hash
 * @returns {Promise<String>} Hashed token
 */
const hashToken = async (token) => {
    return await bcrypt.hash(token, SALT_ROUNDS);
};

/**
 * Compare token with hash
 * @param {String} token - Plain token
 * @param {String} hashedToken - Hashed token
 * @returns {Promise<Boolean>} True if match, false otherwise
 */
const compareToken = async (token, hashedToken) => {
    return await bcrypt.compare(token, hashedToken);
};

module.exports = {
    hashPassword,
    comparePassword,
    hashToken,
    compareToken
};
