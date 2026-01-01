const db = require('../../models');

const findAll = async (page = 1, limit = 10, search = '') => {
    const offset = (page - 1) * limit;
    const where = {};

    if (search) {
        where.username = { [db.Sequelize.Op.like]: `%${search}%` };
    }

    const { count, rows } = await db.User.findAndCountAll({
        where,
        limit: parseInt(limit),
        offset: parseInt(offset),
        include: [
            {
                model: db.Role,
                as: 'roles',
                through: { attributes: [] }
            },
            {
                model: db.Santri,
                as: 'santri',
                attributes: ['id', 'nama', 'nis']
            }
        ],
        order: [['id', 'DESC']],
        distinct: true
    });

    return {
        total: count,
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(count / limit),
        data: rows
    };
};

const findById = async (id) => {
    return await db.User.findByPk(id, {
        include: [
            {
                model: db.Role,
                as: 'roles',
                through: { attributes: [] }
            },
            {
                model: db.Santri,
                as: 'santri',
                attributes: ['id', 'nama', 'nis']
            }
        ]
    });
};

const findByUsername = async (username) => {
    return await db.User.findOne({ where: { username } });
};

const findByEmail = async (email) => {
    return await db.User.findOne({ where: { email } });
};

const create = async (data, transaction) => {
    const user = await db.User.create(data, { transaction });
    if (data.roleIds && data.roleIds.length > 0) {
        await user.setRoles(data.roleIds, { transaction });
    }
    return user;
};

const update = async (id, data, transaction) => {
    const item = await db.User.findByPk(id);
    if (!item) return null;

    await item.update(data, { transaction });

    if (data.roleIds) {
        await item.setRoles(data.roleIds, { transaction });
    }

    return item;
};

const remove = async (id) => {
    const item = await db.User.findByPk(id);
    if (!item) return null;
    await item.destroy();
    return true;
};

module.exports = {
    findAll,
    findById,
    findByUsername,
    findByEmail,
    create,
    update,
    remove
};
