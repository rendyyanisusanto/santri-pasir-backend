const { KamarSantri, Santri, Kamar, Asrama } = require('../../models');
const { Op } = require('sequelize');

class KamarSantriRepository {
    async findAll(page, limit, filters = {}) {
        const offset = (page - 1) * limit;
        const where = {};

        if (filters.santri_id) {
            where.santri_id = filters.santri_id;
        }
        if (filters.kamar_id) {
            where.kamar_id = filters.kamar_id;
        }
        if (filters.tahun) {
            where.tahun = filters.tahun;
        }

        const { rows, count } = await KamarSantri.findAndCountAll({
            where,
            include: [
                {
                    model: Santri,
                    as: 'santri',
                    attributes: ['id', 'nis', 'nama']
                },
                {
                    model: Kamar,
                    as: 'kamar',
                    attributes: ['id', 'kode', 'nama', 'asrama_id'],
                    include: [
                        {
                            model: Asrama,
                            as: 'asrama',
                            attributes: ['id', 'kode', 'nama']
                        }
                    ]
                }
            ],
            limit: parseInt(limit),
            offset: parseInt(offset),
            order: [['tahun', 'DESC'], ['id', 'DESC']]
        });

        return {
            data: rows,
            total: count,
            currentPage: parseInt(page),
            totalPages: Math.ceil(count / limit)
        };
    }

    async findById(id) {
        return await KamarSantri.findByPk(id, {
            include: [
                {
                    model: Santri,
                    as: 'santri',
                    attributes: ['id', 'nis', 'nama']
                },
                {
                    model: Kamar,
                    as: 'kamar',
                    attributes: ['id', 'kode', 'nama', 'asrama_id'],
                    include: [
                        {
                            model: Asrama,
                            as: 'asrama',
                            attributes: ['id', 'kode', 'nama']
                        }
                    ]
                }
            ]
        });
    }

    async findOne(where) {
        return await KamarSantri.findOne({ where });
    }

    async create(data) {
        return await KamarSantri.create(data);
    }

    async bulkCreate(items) {
        return await KamarSantri.bulkCreate(items);
    }

    async update(id, data) {
        const kamarSantri = await KamarSantri.findByPk(id);
        if (!kamarSantri) return null;
        return await kamarSantri.update(data);
    }

    async delete(id) {
        const kamarSantri = await KamarSantri.findByPk(id);
        if (!kamarSantri) return null;
        await kamarSantri.destroy();
        return true;
    }
}

module.exports = new KamarSantriRepository();
