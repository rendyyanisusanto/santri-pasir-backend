const userRepository = require('./user.repository');
const { hashPassword } = require('../../utils/hash');
const db = require('../../models');

const getAllUsers = async (page, limit, search) => {
    return await userRepository.findAll(page, limit, search);
};

const getUserById = async (id) => {
    return await userRepository.findById(id);
};

const createUser = async (data) => {
    const transaction = await db.sequelize.transaction();
    try {
        const existingUsername = await userRepository.findByUsername(data.username);
        if (existingUsername) {
            throw new Error('Username sudah digunakan');
        }

        if (data.email) {
            const existingEmail = await userRepository.findByEmail(data.email);
            if (existingEmail) {
                throw new Error('Email sudah digunakan');
            }
        }

        const hashedPassword = await hashPassword(data.password);
        const userData = { ...data, password: hashedPassword };

        const user = await userRepository.create(userData, transaction);
        await transaction.commit();

        // Return with associations
        return await userRepository.findById(user.id);
    } catch (error) {
        await transaction.rollback();
        throw error;
    }
};

const updateUser = async (id, data) => {
    const transaction = await db.sequelize.transaction();
    try {
        const user = await userRepository.findById(id);
        if (!user) throw new Error('User tidak ditemukan');

        if (data.username && data.username !== user.username) {
            const existingUsername = await userRepository.findByUsername(data.username);
            if (existingUsername) {
                throw new Error('Username sudah digunakan');
            }
        }

        if (data.email && data.email !== user.email) {
            const existingEmail = await userRepository.findByEmail(data.email);
            if (existingEmail) {
                throw new Error('Email sudah digunakan');
            }
        }

        const updateData = { ...data };
        if (data.password) {
            updateData.password = await hashPassword(data.password);
        } else {
            delete updateData.password;
        }

        await userRepository.update(id, updateData, transaction);
        await transaction.commit();

        return await userRepository.findById(id);
    } catch (error) {
        await transaction.rollback();
        throw error;
    }
};

const deleteUser = async (id) => {
    return await userRepository.remove(id);
};

module.exports = {
    getAllUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser
};
