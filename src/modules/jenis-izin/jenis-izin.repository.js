const { JenisIzin } = require('../../models');

const getAllJenisIzin = async (isAktif = null) => {
    const where = {};
    if (isAktif !== null) {
        where.is_aktif = isAktif;
    }

    return await JenisIzin.findAll({
        where,
        order: [['nama', 'ASC']]
    });
};

const getJenisIzinById = async (id) => {
    return await JenisIzin.findByPk(id);
};

const createJenisIzin = async (data) => {
    return await JenisIzin.create(data);
};

const updateJenisIzin = async (id, data) => {
    const jenisIzin = await JenisIzin.findByPk(id);
    if (!jenisIzin) {
        throw new Error('Jenis izin tidak ditemukan');
    }
    return await jenisIzin.update(data);
};

const deleteJenisIzin = async (id) => {
    const jenisIzin = await JenisIzin.findByPk(id);
    if (!jenisIzin) {
        throw new Error('Jenis izin tidak ditemukan');
    }
    return await jenisIzin.destroy();
};

module.exports = {
    getAllJenisIzin,
    getJenisIzinById,
    createJenisIzin,
    updateJenisIzin,
    deleteJenisIzin
};
