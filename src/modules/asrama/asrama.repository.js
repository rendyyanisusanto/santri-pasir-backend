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

    const { count, rows } = await db.Asrama.findAndCountAll({
        where,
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
    return await db.Asrama.findByPk(id, {
        include: [{
            model: db.Kamar,
            as: 'kamars'
        }]
    });
};

const create = async (data) => {
    return await db.Asrama.create(data);
};

const update = async (id, data) => {
    const asrama = await db.Asrama.findByPk(id);
    if (!asrama) return null;
    return await asrama.update(data);
};

const remove = async (id) => {
    const asrama = await db.Asrama.findByPk(id);
    if (!asrama) return null;
    await asrama.destroy();
    return true;
};

module.exports = {
    findAll,
    findById,
    create,
    update,
    remove
};
