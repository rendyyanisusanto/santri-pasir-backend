const db = require('../../models');
const findAll = async (page = 1, limit = 10, status_aktif = null, bidang_id = null) => {
    const offset = (page - 1) * limit;
    const where = {};
    if (status_aktif !== null) where.status_aktif = status_aktif === 'true';
    if (bidang_id) where.bidang_id = bidang_id;
    const { count, rows } = await db.Pengurus.findAndCountAll({
        where,
        include: [
            {
                model: db.Santri,
                as: 'santri',
                attributes: ['id', 'nip', 'nis', 'nama']
            },
            {
                model: db.Bidang,
                as: 'bidang',
                attributes: ['id', 'kode', 'nama', 'scope_type']
            },
            {
                model: db.Kamar,
                as: 'kamar',
                attributes: ['id', 'nama'],
                required: false
            },
            {
                model: db.Asrama,
                as: 'asrama',
                attributes: ['id', 'nama'],
                required: false
            }
        ],
        limit: parseInt(limit),
        offset: parseInt(offset),
        order: [['id', 'DESC']]
    });
    return { total: count, page: parseInt(page), limit: parseInt(limit), totalPages: Math.ceil(count / limit), data: rows };
};
const findById = async (id) => await db.Pengurus.findByPk(id, {
    include: [
        { model: db.Santri, as: 'santri' },
        { model: db.Bidang, as: 'bidang' }
    ]
});
const create = async (data) => await db.Pengurus.create(data);
const update = async (id, data) => {
    const item = await db.Pengurus.findByPk(id);
    if (!item) return null;
    return await item.update(data);
};
const remove = async (id) => {
    const item = await db.Pengurus.findByPk(id);
    if (!item) return null;
    await item.destroy();
    return true;
};
module.exports = { findAll, findById, create, update, remove };
