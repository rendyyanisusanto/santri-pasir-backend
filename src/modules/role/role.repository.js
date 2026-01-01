const db = require('../../models');

const findAll = async (page = 1, limit = 10, search = '') => {
    const offset = (page - 1) * limit;
    const where = {};

    if (search) {
        where.nama = { [db.Sequelize.Op.like]: `%${search}%` };
    }

    const { count, rows } = await db.Role.findAndCountAll({
        where,
        limit: parseInt(limit),
        offset: parseInt(offset),
        order: [['id', 'DESC']]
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
    return await db.Role.findByPk(id);
};

const findByKode = async (kode) => {
    return await db.Role.findOne({ where: { kode } });
};

const create = async (data) => {
    return await db.Role.create(data);
};

const update = async (id, data) => {
    const item = await db.Role.findByPk(id);
    if (!item) return null;
    return await item.update(data);
};

const remove = async (id) => {
    const item = await db.Role.findByPk(id);
    if (!item) return null;
    await item.destroy();
    return true;
};

module.exports = {
    findAll,
    findById,
    findByKode,
    create,
    update,
    remove
};
