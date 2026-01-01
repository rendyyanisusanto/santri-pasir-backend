const db = require('../../models');

const findAll = async (page = 1, limit = 10, search = '', asrama_id = null) => {
    const offset = (page - 1) * limit;
    const where = {};

    if (search) {
        where[db.Sequelize.Op.or] = [
            { kode: { [db.Sequelize.Op.like]: `%${search}%` } },
            { nama: { [db.Sequelize.Op.like]: `%${search}%` } }
        ];
    }

    if (asrama_id) {
        where.asrama_id = asrama_id;
    }

    const { count, rows } = await db.Kamar.findAndCountAll({
        where,
        include: [{ model: db.Asrama, as: 'asrama' }],
        limit: parseInt(limit),
        offset: parseInt(offset),
        order: [['id', 'ASC']]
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
    return await db.Kamar.findByPk(id, {
        include: [{ model: db.Asrama, as: 'asrama' }]
    });
};

const create = async (data) => {
    return await db.Kamar.create(data);
};

const update = async (id, data) => {
    const kamar = await db.Kamar.findByPk(id);
    if (!kamar) return null;
    return await kamar.update(data);
};

const remove = async (id) => {
    const kamar = await db.Kamar.findByPk(id);
    if (!kamar) return null;
    await kamar.destroy();
    return true;
};

module.exports = { findAll, findById, create, update, remove };
