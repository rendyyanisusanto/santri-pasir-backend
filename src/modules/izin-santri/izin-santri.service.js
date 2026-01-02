const izinSantriRepository = require('./izin-santri.repository');
const { Pengurus, Kamar } = require('../../models');

const createIzin = async (data, userId, userRoles) => {
    // Validate dates
    if (data.tanggal_kembali && data.tanggal_kembali < data.tanggal_keluar) {
        throw new Error('Tanggal kembali tidak boleh lebih awal dari tanggal keluar');
    }

    // Get pengurus_id for audit trail (who created)
    const pengurus = await Pengurus.findOne({
        where: { santri_id: userId }
    });

    // Set default status
    const izinData = {
        ...data,
        status: 'PENGAJUAN'
    };

    return await izinSantriRepository.createIzin(izinData);
};


const getIzinList = async (filters, pagination, userId, userRoles) => {
    // Role-based filtering logic
    // We need to fetch the complete user object or at least Pengurus data
    // Since we only receive userId and userRoles arrays here, we should fetch Pengurus data if needed

    // Check if user has roles that require scoping
    const isKetuaKamar = userRoles.includes('KETUA_KAMAR');
    const isAsrama = userRoles.includes('ASRAMA');
    const isAdmin = userRoles.includes('ADMIN');

    if (!isAdmin) {
        const pengurus = await Pengurus.findOne({ where: { santri_id: userId } });

        if (isAsrama) {
            if (pengurus && pengurus.asrama_id) {
                filters.asrama_id = pengurus.asrama_id;
            } else {
                filters.asrama_id = -1; // Block access
            }
        } else if (isKetuaKamar) {
            if (pengurus && pengurus.kamar_id) {
                filters.kamar_id = pengurus.kamar_id;
            } else {
                filters.kamar_id = -1; // Block access
            }
        }
    }

    return await izinSantriRepository.getIzinList(filters, pagination);
};

const getIzinById = async (id, userId, userRoles) => {
    const izin = await izinSantriRepository.getIzinById(id);

    if (!izin) {
        throw new Error('Izin tidak ditemukan');
    }

    // TODO: Implement KETUA_KAMAR access control with kamar_santri join
    // For now, all roles can see all izin

    return izin;
};

const updateIzinStatus = async (id, status, userId, userRoles) => {
    // Get the izin data first to check jenis
    const izin = await izinSantriRepository.getIzinById(id);
    if (!izin) {
        throw new Error('Izin tidak ditemukan');
    }

    // Check approval permission based on jenis izin
    const jenisIzinNama = izin.jenisIzin?.nama?.toUpperCase();
    const isAdmin = userRoles.includes('ADMIN');
    const isUKP = userRoles.includes('UKP');
    const isAsrama = userRoles.includes('ASRAMA');
    const isPAU = userRoles.includes('PAU');

    // SAKIT: Only UKP and ADMIN can approve
    if (jenisIzinNama === 'SAKIT') {
        if (!isAdmin && !isUKP) {
            throw new Error('Izin sakit hanya dapat disetujui oleh UKP atau ADMIN');
        }
    } else {
        // Other izin types: ADMIN, ASRAMA, PAU can approve
        if (!isAdmin && !isAsrama && !isPAU) {
            throw new Error('Tidak memiliki akses untuk menyetujui/menolak izin ini');
        }
    }

    // Validate status transition
    const validStatuses = ['DISETUJUI', 'DITOLAK', 'SELESAI'];
    if (!validStatuses.includes(status)) {
        throw new Error('Status tidak valid');
    }

    // Get pengurus_id
    const pengurus = await Pengurus.findOne({
        where: { santri_id: userId }
    });

    return await izinSantriRepository.updateIzinStatus(id, status, pengurus?.id);
};

const updateIzin = async (id, data, userId, userRoles) => {
    const izin = await izinSantriRepository.getIzinById(id);

    if (!izin) {
        throw new Error('Izin tidak ditemukan');
    }

    // Can only edit if status is still PENGAJUAN
    if (izin.status !== 'PENGAJUAN') {
        throw new Error('Tidak dapat mengubah izin yang sudah diproses');
    }

    // Validate dates
    if (data.tanggal_kembali && data.tanggal_kembali < (data.tanggal_keluar || izin.tanggal_keluar)) {
        throw new Error('Tanggal kembali tidak boleh lebih awal dari tanggal keluar');
    }

    return await izinSantriRepository.updateIzin(id, data);
};

const deleteIzin = async (id, userId, userRoles) => {
    const izin = await izinSantriRepository.getIzinById(id);

    if (!izin) {
        throw new Error('Izin tidak ditemukan');
    }

    // Can only delete if status is still PENGAJUAN
    if (izin.status !== 'PENGAJUAN') {
        throw new Error('Tidak dapat menghapus izin yang sudah diproses');
    }

    return await izinSantriRepository.deleteIzin(id);
};

module.exports = {
    createIzin,
    getIzinList,
    getIzinById,
    updateIzinStatus,
    updateIzin,
    deleteIzin
};
