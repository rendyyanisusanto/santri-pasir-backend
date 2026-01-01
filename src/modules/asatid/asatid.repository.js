const db = require('../../models');
const findAll = async (page = 1, limit = 10, status_aktif = null) => {
    const offset = (page - 1) * limit;
    const where = {};
    if (status_aktif !== null) where.status_aktif = status_aktif === 'true';
    const { count, rows } = await db.Asatid.findAndCountAll({
        where,
        include: [{ model: db.Santri, as: 'santri' }],
        limit: parseInt(limit),
        offset: parseInt(offset),
        order: [['id', 'DESC']]
    });
    return { total: count, page: parseInt(page), limit: parseInt(limit), totalPages: Math.ceil(count / limit), data: rows };
};
const findById = async (id) => await db.Asatid.findByPk(id, { include: [{ model: db.Santri, as: 'santri' }] });
const create = async (data) => await db.Asatid.create(data);
const update = async (id, data) => {
    const item = await db.Asatid.findByPk(id);
    if (!item) return null;
    return await item.update(data);
};
const remove = async (id) => {
    const item = await db.Asatid.findByPk(id);
    if (!item) return null;
    await item.destroy();
    return true;
};
module.exports = { findAll, findById, create, update, remove };
