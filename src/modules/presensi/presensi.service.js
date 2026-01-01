const presensiRepository = require('./presensi.repository');

const createPresensi = async (data, userId) => {
    const { tanggal, presensi_setting_id, kamar_id, details } = data;

    // Validate that details array is not empty
    if (!details || details.length === 0) {
        throw new Error('Detail presensi tidak boleh kosong');
    }

    // Check if presensi already exists for this date, kamar, and session
    const existing = await presensiRepository.checkExistingPresensi(
        tanggal,
        kamar_id,
        presensi_setting_id
    );

    // If exists, delete it and create new one (upsert behavior for auto-save)
    if (existing) {
        await presensiRepository.deletePresensi(existing.id);
    }

    // Get pengurus_id from user (assuming user has pengurus relation)
    const presensiData = {
        tanggal,
        presensi_setting_id,
        kamar_id,
        pengurus_id: userId // This will be the authenticated user's pengurus ID
    };

    return await presensiRepository.createPresensi(presensiData, details);
};

const getPresensiById = async (id) => {
    const presensi = await presensiRepository.getPresensiById(id);
    if (!presensi) {
        throw new Error('Presensi tidak ditemukan');
    }
    return presensi;
};

const getPresensiByFilters = async (tanggal, kamar_id, presensi_setting_id) => {
    return await presensiRepository.getPresensiByFilters(tanggal, kamar_id, presensi_setting_id);
};

module.exports = {
    createPresensi,
    getPresensiById,
    getPresensiByFilters
};
