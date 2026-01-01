const db = require('../../models');
const { hashPassword, comparePassword, hashToken, compareToken } = require('../../utils/hash');
const { generateAccessToken, generateRefreshToken, verifyRefreshToken } = require('../../utils/token');

/**
 * Login user
 */
const login = async (username, password) => {
    // Find user with roles and profile data
    const user = await db.User.findOne({
        where: { username },
        include: [
            {
                model: db.Role,
                as: 'roles',
                through: { attributes: [] }
            },
            {
                model: db.Santri,
                as: 'santri',
                attributes: ['id', 'nama', 'nis', 'foto'],
                include: [
                    {
                        model: db.Pengurus,
                        as: 'pengurusHistory',
                        where: { status_aktif: true },
                        required: false,
                        include: [
                            {
                                model: db.Kamar,
                                as: 'kamar',
                                attributes: ['id', 'nama']
                            },
                            {
                                model: db.Asrama,
                                as: 'asrama',
                                attributes: ['id', 'nama']
                            }
                        ]
                    }
                ]
            }
        ]
    });

    if (!user) {
        throw new Error('Invalid credentials');
    }

    if (!user.is_active) {
        throw new Error('User account is inactive');
    }

    // Verify password
    const isPasswordValid = await comparePassword(password, user.password);
    if (!isPasswordValid) {
        throw new Error('Invalid credentials');
    }

    // Generate tokens
    const payload = {
        id: user.id,
        username: user.username,
        roles: user.roles.map(role => role.kode)
    };

    const accessToken = generateAccessToken(payload);
    const refreshToken = generateRefreshToken({ id: user.id });

    // Store hashed refresh token
    const hashedRefreshToken = await hashToken(refreshToken);
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7); // 7 days

    await db.RefreshToken.create({
        user_id: user.id,
        token: hashedRefreshToken,
        expires_at: expiresAt
    });

    // Update last login
    await user.update({ last_login_at: new Date() });

    // Prepare response data
    const activePengurus = user.santri?.pengurusHistory?.[0]; // Get the first active pengurus record

    return {
        accessToken,
        refreshToken,
        user: {
            id: user.id,
            username: user.username,
            email: user.email,
            roles: user.roles.map(role => ({ kode: role.kode, nama: role.nama })),
            // Add Profile Data
            nama_lengkap: user.santri?.nama || user.username,
            nis: user.santri?.nis,
            foto: user.santri?.foto,
            pengurus: activePengurus ? {
                id: activePengurus.id,
                kamar_id: activePengurus.kamar_id,
                kamar_nama: activePengurus.kamar?.nama,
                asrama_id: activePengurus.asrama_id,
                asrama_nama: activePengurus.asrama?.nama,
                bidang_id: activePengurus.bidang_id
            } : null
        }
    };
};

/**
 * Refresh access token
 */
const refresh = async (refreshToken) => {
    // Verify refresh token
    let decoded;
    try {
        decoded = verifyRefreshToken(refreshToken);
    } catch (error) {
        throw new Error('Invalid or expired refresh token');
    }

    // Find user
    const user = await db.User.findByPk(decoded.id, {
        include: [
            {
                model: db.Role,
                as: 'roles',
                through: { attributes: [] }
            },
            {
                model: db.RefreshToken,
                as: 'refreshTokens',
                where: {
                    revoked_at: null,
                    expires_at: {
                        [db.Sequelize.Op.gt]: new Date()
                    }
                },
                required: false
            }
        ]
    });

    if (!user || !user.is_active) {
        throw new Error('User not found or inactive');
    }

    // Verify refresh token exists and is valid
    let tokenFound = false;
    for (const storedToken of user.refreshTokens) {
        const isValid = await compareToken(refreshToken, storedToken.token);
        if (isValid) {
            tokenFound = true;
            break;
        }
    }

    if (!tokenFound) {
        throw new Error('Refresh token not found or revoked');
    }

    // Generate new access token
    const payload = {
        id: user.id,
        username: user.username,
        roles: user.roles.map(role => role.kode)
    };

    const accessToken = generateAccessToken(payload);

    return {
        accessToken,
        user: {
            id: user.id,
            username: user.username,
            email: user.email,
            roles: user.roles.map(role => ({ kode: role.kode, nama: role.nama }))
        }
    };
};

/**
 * Logout user (revoke refresh token)
 */
const logout = async (userId, refreshToken) => {
    // Find and revoke the refresh token
    const tokens = await db.RefreshToken.findAll({
        where: {
            user_id: userId,
            revoked_at: null
        }
    });

    for (const storedToken of tokens) {
        const isMatch = await compareToken(refreshToken, storedToken.token);
        if (isMatch) {
            await storedToken.update({ revoked_at: new Date() });
            return true;
        }
    }

    return false;
};

module.exports = {
    login,
    refresh,
    logout
};
