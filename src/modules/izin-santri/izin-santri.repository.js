const { IzinSantri, Santri, JenisIzin, Pengurus, KamarSantri, Kamar, Asrama } = require('../../models');
const { Op } = require('sequelize');

const createIzin = async (data) => {
    return await IzinSantri.create(data);
};

const getIzinById = async (id) => {
    return await IzinSantri.findByPk(id, {
        include: [
            {
                model: Santri,
                as: 'santri',
                attributes: ['id', 'nis', 'nama']
            },
            {
                model: JenisIzin,
                as: 'jenisIzin',
                attributes: ['id', 'nama']
            },
            {
                model: Pengurus,
                as: 'pengurus',
                attributes: ['id'],
                include: [
                    {
                        model: Santri,
                        as: 'santri',
                        attributes: ['id', 'nama']
                    }
                ]
            }
        ]
    });
};

const getIzinList = async (filters = {}, pagination = {}) => {
    const { santri_id, status, jenis_izin_id, tanggal_dari, tanggal_sampai, kamar_id, asrama_id } = filters;
    const { page = 1, limit = 10 } = pagination;

    const where = {};

    // Filter by santri_id
    if (santri_id) {
        where.santri_id = santri_id;
    }

    // Filter by status
    if (status) {
        where.status = status;
    }

    // Filter by jenis_izin_id
    if (jenis_izin_id) {
        where.jenis_izin_id = jenis_izin_id;
    }

    // Filter by date range
    if (tanggal_dari || tanggal_sampai) {
        where.tanggal_keluar = {};
        if (tanggal_dari) {
            where.tanggal_keluar[Op.gte] = tanggal_dari;
        }
        if (tanggal_sampai) {
            where.tanggal_keluar[Op.lte] = tanggal_sampai;
        }
    }

    // Prepare nested include for Role-based filtering (Kamar/Asrama)
    const currentYear = new Date().getFullYear();
    const santriInclude = {
        model: Santri,
        as: 'santri',
        attributes: ['id', 'nis', 'nama'],
        include: []
    };

    // Add kamar filtering if needed
    if (kamar_id || asrama_id) {
        const kamarHistoryWhere = { tahun: currentYear };
        if (kamar_id) {
            kamarHistoryWhere.kamar_id = kamar_id;
        }

        const kamarInclude = {
            model: Kamar,
            as: 'kamar',
            attributes: ['id', 'nama', 'asrama_id'],
            required: asrama_id ? true : false
        };

        if (asrama_id) {
            kamarInclude.where = { asrama_id: asrama_id };
        }

        santriInclude.include.push({
            model: KamarSantri,
            as: 'kamarHistory',
            where: kamarHistoryWhere,
            required: true,
            attributes: ['id', 'kamar_id', 'tahun'],
            include: [kamarInclude]
        });

        santriInclude.required = true;
    } else {
        // Even without filtering, include kamar data for display
        santriInclude.include.push({
            model: KamarSantri,
            as: 'kamarHistory',
            where: { tahun: currentYear },
            required: false,
            attributes: ['id', 'kamar_id', 'tahun'],
            include: [{
                model: Kamar,
                as: 'kamar',
                attributes: ['id', 'nama', 'asrama_id']
            }]
        });
    }

    const offset = (page - 1) * limit;

    const { count, rows } = await IzinSantri.findAndCountAll({
        where,
        include: [
            santriInclude,
            {
                model: JenisIzin,
                as: 'jenisIzin',
                attributes: ['id', 'nama']
            },
            {
                model: Pengurus,
                as: 'pengurus',
                attributes: ['id'],
                required: false,
                include: [
                    {
                        model: Santri,
                        as: 'santri',
                        attributes: ['id', 'nama']
                    }
                ]
            }
        ],
        order: [['created_at', 'DESC']],
        limit: parseInt(limit),
        offset: parseInt(offset),
        distinct: true,
        subQuery: false
    });

    return {
        data: rows,
        total: count,
        page: parseInt(page),
        totalPages: Math.ceil(count / limit)
    };
};

const updateIzinStatus = async (id, status, pengurusId) => {
    const izin = await IzinSantri.findByPk(id);
    if (!izin) {
        throw new Error('Izin tidak ditemukan');
    }

    return await izin.update({
        status,
        pengurus_id: pengurusId,
        approved_at: new Date()
    });
};

const updateIzin = async (id, data) => {
    const izin = await IzinSantri.findByPk(id);
    if (!izin) {
        throw new Error('Izin tidak ditemukan');
    }

    return await izin.update(data);
};

const deleteIzin = async (id) => {
    const izin = await IzinSantri.findByPk(id);
    if (!izin) {
        throw new Error('Izin tidak ditemukan');
    }

    return await izin.destroy();
};

module.exports = {
    createIzin,
    getIzinById,
    getIzinList,
    updateIzinStatus,
    updateIzin,
    deleteIzin
};
