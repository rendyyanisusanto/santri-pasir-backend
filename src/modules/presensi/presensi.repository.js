const { Presensi, PresensiDetail, PresensiSetting, Kamar, Santri, Pengurus } = require('../../models');
const { sequelize } = require('../../models');

const createPresensi = async (presensiData, details) => {
    const transaction = await sequelize.transaction();

    try {
        // Create the main presensi record
        const presensi = await Presensi.create({
            tanggal: presensiData.tanggal,
            presensi_setting_id: presensiData.presensi_setting_id,
            kamar_id: presensiData.kamar_id,
            pengurus_id: presensiData.pengurus_id
        }, { transaction });

        // Create presensi details
        const presensiDetails = details.map(detail => ({
            presensi_id: presensi.id,
            santri_id: detail.santri_id,
            status: detail.status,
            keterangan: detail.keterangan || null
        }));

        await PresensiDetail.bulkCreate(presensiDetails, { transaction });

        await transaction.commit();

        // Fetch the created presensi with relations
        return await getPresensiById(presensi.id);
    } catch (error) {
        await transaction.rollback();
        throw error;
    }
};

const getPresensiById = async (id) => {
    return await Presensi.findByPk(id, {
        include: [
            {
                model: PresensiSetting,
                as: 'setting'
            },
            {
                model: Kamar,
                as: 'kamar'
            },
            {
                model: Pengurus,
                as: 'pengurus'
            },
            {
                model: PresensiDetail,
                as: 'details',
                include: [
                    {
                        model: Santri,
                        as: 'santri',
                        attributes: ['id', 'nis', 'nama']
                    }
                ]
            }
        ]
    });
};

const checkExistingPresensi = async (tanggal, kamar_id, presensi_setting_id) => {
    return await Presensi.findOne({
        where: {
            tanggal,
            kamar_id,
            presensi_setting_id
        }
    });
};

const getPresensiByFilters = async (tanggal, kamar_id, presensi_setting_id) => {
    return await Presensi.findOne({
        where: {
            tanggal,
            kamar_id,
            presensi_setting_id
        },
        include: [
            {
                model: PresensiSetting,
                as: 'setting'
            },
            {
                model: Kamar,
                as: 'kamar'
            },
            {
                model: Pengurus,
                as: 'pengurus'
            },
            {
                model: PresensiDetail,
                as: 'details',
                include: [
                    {
                        model: Santri,
                        as: 'santri',
                        attributes: ['id', 'nis', 'nama']
                    }
                ]
            }
        ]
    });
};

const deletePresensi = async (id) => {
    const transaction = await sequelize.transaction();

    try {
        // Delete all presensi details first (foreign key constraint)
        await PresensiDetail.destroy({
            where: { presensi_id: id },
            transaction
        });

        // Then delete the presensi record
        await Presensi.destroy({
            where: { id },
            transaction
        });

        await transaction.commit();
    } catch (error) {
        await transaction.rollback();
        throw error;
    }
};

module.exports = {
    createPresensi,
    getPresensiById,
    checkExistingPresensi,
    getPresensiByFilters,
    deletePresensi
};
