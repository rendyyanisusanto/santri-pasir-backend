const express = require('express');
const router = express.Router();

// Import module routes
const authRoutes = require('./modules/auth/auth.routes');
const santriRoutes = require('./modules/santri/santri.routes');
const asramaRoutes = require('./modules/asrama/asrama.routes');
const kamarRoutes = require('./modules/kamar/kamar.routes');
const kamarSantriRoutes = require('./modules/kamar-santri/kamar-santri.routes');
const sekolahRoutes = require('./modules/sekolah/sekolah.routes');
const kelasMadinRoutes = require('./modules/kelas-madin/kelas-madin.routes');
const kelasTahfidzRoutes = require('./modules/kelas-tahfidz/kelas-tahfidz.routes');
const bidangRoutes = require('./modules/bidang/bidang.routes');
const asatidRoutes = require('./modules/asatid/asatid.routes');
const pengurusRoutes = require('./modules/pengurus/pengurus.routes');
const kafilRoutes = require('./modules/kafil/kafil.routes');
const presensiSettingRoutes = require('./modules/presensi-setting/presensi-setting.routes');
const presensiRoutes = require('./modules/presensi/presensi.routes');
const userRoutes = require('./modules/user/user.routes');
const roleRoutes = require('./modules/role/role.routes');
const jenisIzinRoutes = require('./modules/jenis-izin/jenis-izin.routes');
const izinSantriRoutes = require('./modules/izin-santri/izin-santri.routes');

// API Info - Root endpoint
router.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'Santri Pasir API',
        version: '1.0.0',
        endpoints: {
            health: 'GET /api/health',
            auth: {
                login: 'POST /api/auth/login',
                refresh: 'POST /api/auth/refresh',
                logout: 'POST /api/auth/logout'
            },
            santri: 'GET /api/santri',
            asrama: 'GET /api/asrama',
            kamar: 'GET /api/kamar',
            kamarSantri: 'GET /api/kamar-santri',
            sekolah: 'GET /api/sekolah',
            kelasMadin: 'GET /api/kelas-madin',
            kelasTahfidz: 'GET /api/kelas-tahfidz',
            bidang: 'GET /api/bidang',
            asatid: 'GET /api/asatid',
            pengurus: 'GET /api/pengurus',
            kafil: 'GET /api/kafil',
            presensiSetting: 'GET /api/presensi-setting',
            presensi: 'POST /api/presensi',
            jenisIzin: 'GET /api/jenis-izin',
            izinSantri: 'GET /api/izin-santri'
        }
    });
});

// Health check
router.get('/health', (req, res) => {
    res.json({ status: 'OK', message: 'API is running' });
});

// Mount routes
router.use('/auth', authRoutes);
router.use('/santri', santriRoutes);
router.use('/asrama', asramaRoutes);
router.use('/kamar', kamarRoutes);
router.use('/kamar-santri', kamarSantriRoutes);
router.use('/sekolah', sekolahRoutes);
router.use('/kelas-madin', kelasMadinRoutes);
router.use('/kelas-tahfidz', kelasTahfidzRoutes);
router.use('/bidang', bidangRoutes);
router.use('/asatid', asatidRoutes);
router.use('/pengurus', pengurusRoutes);
router.use('/kafil', kafilRoutes);
router.use('/presensi-setting', presensiSettingRoutes);
router.use('/presensi', presensiRoutes);
router.use('/users', userRoutes);
router.use('/roles', roleRoutes);
router.use('/jenis-izin', jenisIzinRoutes);
router.use('/izin-santri', izinSantriRoutes);

module.exports = router;
