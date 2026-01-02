const db = require('../../models');

/**
 * Find all santri with pagination
 */
const findAll = async (page = 1, limit = 10, search = '', kamarId = null, asramaId = null, checkDate = null) => {
    const offset = (page - 1) * limit;

    const where = {};
    if (search) {
        where[db.Sequelize.Op.or] = [
            { nip: { [db.Sequelize.Op.like]: `%${search}%` } },
            { nis: { [db.Sequelize.Op.like]: `%${search}%` } },
            { nama: { [db.Sequelize.Op.like]: `%${search}%` } },
            { nik: { [db.Sequelize.Op.like]: `%${search}%` } }
        ];
    }

    const currentYear = new Date().getFullYear();

    // Build kamarHistory include with conditional where clause
    const kamarHistoryWhere = { tahun: currentYear };
    if (kamarId) {
        kamarHistoryWhere.kamar_id = kamarId;
    }

    // Prepare Kamar include options
    const kamarInclude = {
        model: db.Kamar,
        as: 'kamar',
        required: asramaId ? true : false, // Force INNER JOIN when filtering by asrama
        where: asramaId ? { asrama_id: asramaId } : undefined, // Filter by asrama_id
        include: [
            {
                model: db.Asrama,
                as: 'asrama'
            }
        ]
    };

    // Prepare includes array
    const includes = [
        {
            model: db.KamarSantri,
            as: 'kamarHistory',
            where: kamarHistoryWhere,
            required: (kamarId || asramaId) ? true : false,
            include: [kamarInclude]
        }
    ];

    // If checkDate is provided, include active IzinSantri
    if (checkDate) {
        includes.push({
            model: db.IzinSantri,
            as: 'izinSantri', // Ensure this alias matches model association
            required: false, // LEFT JOIN, we want santri even if no izin
            where: {
                status: 'DISETUJUI',
                tanggal_keluar: { [db.Sequelize.Op.lte]: checkDate },
                [db.Sequelize.Op.or]: [
                    { tanggal_kembali: null },
                    { tanggal_kembali: { [db.Sequelize.Op.gte]: checkDate } }
                ]
            },
            include: [
                {
                    model: db.JenisIzin,
                    as: 'jenisIzin',
                    attributes: ['id', 'nama']
                }
            ]
        });
    }

    const { count, rows } = await db.Santri.findAndCountAll({
        where,
        limit: parseInt(limit),
        offset: parseInt(offset),
        order: [['created_at', 'DESC']],
        attributes: { exclude: ['deleted_by', 'delete_reason'] },
        distinct: true,
        subQuery: false,
        include: includes
    });

    // If checkDate is provided, we need to fetch active izin for these santri
    // Doing it in a separate query often performs better than a complex join with logic, 
    // or we can append it to the map.
    // However, to keep it consistent, let's modify the include above if checkDate is passed.
    // But since findAll arguments are positional, let's keep it simple and do a post-fetch attach 
    // or modify query construction.

    // Better approach: Add ActiveIzin include if checkDate is present.
    // Due to function signature limitations, let's assume checkDate might be passed in `search` object or a new arg.
    // For now, let's stick to the current signature and update it.

    // Log results for debugging
    if (checkDate) {
        console.log(`🔍 [Repo] findAll checkDate: "${checkDate}"`);
        // Check rows
        const withIzin = rows.filter(r => r.izinSantri && r.izinSantri.length > 0);
        console.log(`🔍 [Repo] Santri with Izin: ${withIzin.length}`);
        if (withIzin.length > 0) {
            const first = withIzin[0];
            console.log(`   Sample Izin: Santri=${first.nama}, Keluar=${first.izinSantri[0].tanggal_keluar}, Kembali=${first.izinSantri[0].tanggal_kembali}`);
        }
    }

    return {
        total: count,
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(count / limit),
        data: rows
    };
};



/**
 * Find santri by ID
 */
const findById = async (id) => {
    const currentYear = new Date().getFullYear();

    return await db.Santri.findByPk(id, {
        attributes: { exclude: ['deleted_by', 'delete_reason'] },
        include: [
            {
                model: db.KamarSantri,
                as: 'kamarHistory',
                where: { tahun: currentYear },
                required: false,
                include: [
                    {
                        model: db.Kamar,
                        as: 'kamar',
                        include: [
                            {
                                model: db.Asrama,
                                as: 'asrama'
                            }
                        ]
                    }
                ]
            }
        ]
    });
};

/**
 * Create new santri
 */
const create = async (data, userId) => {
    return await db.Santri.create({
        ...data,
        created_by: userId,
        updated_by: userId
    });
};

/**
 * Update santri
 */
const update = async (id, data, userId) => {
    const santri = await db.Santri.findByPk(id);
    if (!santri) {
        return null;
    }

    return await santri.update({
        ...data,
        updated_by: userId
    });
};

/**
 * Soft delete santri
 */
const remove = async (id, userId, reason = '') => {
    const santri = await db.Santri.findByPk(id);
    if (!santri) {
        return null;
    }

    await santri.update({
        deleted_by: userId,
        delete_reason: reason
    });

    await santri.destroy(); // Soft delete (paranoid)

    return true;
};

/**
 * Find santri by  NIP (for duplicate check)
 */
const findByNip = async (nip) => {
    return await db.Santri.findOne({
        where: { nip },
        paranoid: true // Only check active records, allow reuse of soft-deleted NIPs
    });
};

/**
 * Find santri by NIS (for duplicate check)
 */
const findByNis = async (nis) => {
    return await db.Santri.findOne({
        where: { nis },
        paranoid: false // Include soft-deleted records
    });
};

/**
 * Bulk create santri
 */
const bulkCreate = async (santriArray, userId) => {
    const transaction = await db.sequelize.transaction();

    try {
        const santriWithAudit = santriArray.map(santri => ({
            ...santri,
            created_by: userId,
            updated_by: userId
        }));

        const result = await db.Santri.bulkCreate(santriWithAudit, { transaction });
        await transaction.commit();
        return result;
    } catch (error) {
        await transaction.rollback();
        throw error;
    }
};

module.exports = {
    findAll,
    findById,
    create,
    update,
    remove,
    findByNis,
    findByNip,
    bulkCreate
};
