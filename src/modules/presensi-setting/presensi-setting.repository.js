const db = require('../../models');

const findAll = async (page = 1, limit = 10) => {
    const offset = (page - 1) * limit;

    const { count, rows } = await db.PresensiSetting.findAndCountAll({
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
    return await db.PresensiSetting.findByPk(id);
};

const create = async (data) => {
    return await db.PresensiSetting.create(data);
};

const update = async (id, data) => {
    const item = await db.PresensiSetting.findByPk(id);
    if (!item) return null;
    return await item.update(data);
};

const remove = async (id) => {
    const item = await db.PresensiSetting.findByPk(id);
    if (!item) return null;
    await item.destroy();
    return true;
};

module.exports = {
    findAll,
    findById,
    create,
    update,
    remove
};
