const db = require('../../models');
const findAll = async (page = 1, limit = 10, search = '') => {
    const offset = (page - 1) * limit;
    const where = {};
    if (search) {
        where[db.Sequelize.Op.or] = [
            { kode: { [db.Sequelize.Op.like]: `%${search}%` } },
            { nama: { [db.Sequelize.Op.like]: `%${search}%` } }
        ];
    }
    const { count, rows } = await db.KelasTahfidz.findAndCountAll({
        where, limit: parseInt(limit), offset: parseInt(offset), order: [['id', 'ASC']]
    });
    return { total: count, page: parseInt(page), limit: parseInt(limit), totalPages: Math.ceil(count / limit), data: rows };
};
const findById = async (id) => await db.KelasTahfidz.findByPk(id);
const create = async (data) => await db.KelasTahfidz.create(data);
const update = async (id, data) => {
    const item = await db.KelasTahfidz.findByPk(id);
    if (!item) return null;
    return await item.update(data);
};
const remove = async (id) => {
    const item = await db.KelasTahfidz.findByPk(id);
    if (!item) return null;
    await item.destroy();
    return true;
};
module.exports = { findAll, findById, create, update, remove };
