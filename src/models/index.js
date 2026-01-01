const { Sequelize } = require('sequelize');
const env = require('../config/env');
const dbConfig = require('../config/database')[env.nodeEnv];

// Initialize Sequelize
const sequelize = new Sequelize(
    dbConfig.database,
    dbConfig.username,
    dbConfig.password,
    dbConfig
);

const db = {};

db.Sequelize = Sequelize;
db.sequelize = sequelize;

// Import models
db.User = require('./User')(sequelize, Sequelize);
db.Role = require('./Role')(sequelize, Sequelize);
db.UserRole = require('./UserRole')(sequelize, Sequelize);
db.RefreshToken = require('./RefreshToken')(sequelize, Sequelize);
db.Santri = require('./Santri')(sequelize, Sequelize);
db.Asrama = require('./Asrama')(sequelize, Sequelize);
db.Kamar = require('./Kamar')(sequelize, Sequelize);
db.Sekolah = require('./Sekolah')(sequelize, Sequelize);
db.KelasMadin = require('./KelasMadin')(sequelize, Sequelize);
db.KelasTahfidz = require('./KelasTahfidz')(sequelize, Sequelize);
db.PendidikanSantri = require('./PendidikanSantri')(sequelize, Sequelize);
db.KamarSantri = require('./KamarSantri')(sequelize, Sequelize);
db.Bidang = require('./Bidang')(sequelize, Sequelize);
db.Pengurus = require('./Pengurus')(sequelize, Sequelize);
db.Asatid = require('./Asatid')(sequelize, Sequelize);
db.Kafil = require('./Kafil')(sequelize, Sequelize);
db.PresensiSetting = require('./PresensiSetting')(sequelize, Sequelize);
db.Presensi = require('./Presensi')(sequelize, Sequelize);
db.PresensiDetail = require('./PresensiDetail')(sequelize, Sequelize);
db.JenisIzin = require('./JenisIzin')(sequelize, Sequelize);
db.IzinSantri = require('./IzinSantri')(sequelize, Sequelize);

// Define associations
// User - Role (many-to-many)
db.User.belongsToMany(db.Role, {
    through: db.UserRole,
    foreignKey: 'user_id',
    otherKey: 'role_id',
    as: 'roles'
});
db.Role.belongsToMany(db.User, {
    through: db.UserRole,
    foreignKey: 'role_id',
    otherKey: 'user_id',
    as: 'users'
});

// User - RefreshToken (one-to-many)
db.User.hasMany(db.RefreshToken, {
    foreignKey: 'user_id',
    as: 'refreshTokens'
});
db.RefreshToken.belongsTo(db.User, {
    foreignKey: 'user_id',
    as: 'user'
});

// User - Santri (one-to-one)
db.User.belongsTo(db.Santri, {
    foreignKey: 'santri_id',
    as: 'santri'
});
db.Santri.hasOne(db.User, {
    foreignKey: 'santri_id',
    as: 'user'
});

// Asrama - Kamar (one-to-many)
db.Asrama.hasMany(db.Kamar, {
    foreignKey: 'asrama_id',
    as: 'kamars'
});
db.Kamar.belongsTo(db.Asrama, {
    foreignKey: 'asrama_id',
    as: 'asrama'
});

// PendidikanSantri - Santri
db.PendidikanSantri.belongsTo(db.Santri, {
    foreignKey: 'santri_id',
    as: 'santri'
});
db.Santri.hasOne(db.PendidikanSantri, {
    foreignKey: 'santri_id',
    as: 'pendidikan'
});

// PendidikanSantri - KelasMadin
db.PendidikanSantri.belongsTo(db.KelasMadin, {
    foreignKey: 'kelas_madin_id',
    as: 'kelasMadin'
});

// PendidikanSantri - KelasTahfidz
db.PendidikanSantri.belongsTo(db.KelasTahfidz, {
    foreignKey: 'kelas_tahfidz_id',
    as: 'kelasTahfidz'
});

// PendidikanSantri - Sekolah
db.PendidikanSantri.belongsTo(db.Sekolah, {
    foreignKey: 'sekolah_id',
    as: 'sekolah'
});

// KamarSantri - Santri
db.KamarSantri.belongsTo(db.Santri, {
    foreignKey: 'santri_id',
    as: 'santri'
});
db.Santri.hasMany(db.KamarSantri, {
    foreignKey: 'santri_id',
    as: 'kamarHistory'
});

// KamarSantri - Kamar
db.KamarSantri.belongsTo(db.Kamar, {
    foreignKey: 'kamar_id',
    as: 'kamar'
});
db.Kamar.hasMany(db.KamarSantri, {
    foreignKey: 'kamar_id',
    as: 'santriHistory'
});

// Pengurus - Santri
db.Pengurus.belongsTo(db.Santri, {
    foreignKey: 'santri_id',
    as: 'santri'
});
db.Santri.hasMany(db.Pengurus, {
    foreignKey: 'santri_id',
    as: 'pengurusHistory'
});

// Pengurus - Bidang
db.Pengurus.belongsTo(db.Bidang, {
    foreignKey: 'bidang_id',
    as: 'bidang'
});
db.Bidang.hasMany(db.Pengurus, {
    foreignKey: 'bidang_id',
    as: 'pengurus'
});

// Pengurus - Kamar
db.Pengurus.belongsTo(db.Kamar, {
    foreignKey: 'kamar_id',
    as: 'kamar'
});
db.Kamar.hasMany(db.Pengurus, {
    foreignKey: 'kamar_id',
    as: 'pengurus'
});

// Pengurus - Asrama
db.Pengurus.belongsTo(db.Asrama, {
    foreignKey: 'asrama_id',
    as: 'asrama'
});
db.Asrama.hasMany(db.Pengurus, {
    foreignKey: 'asrama_id',
    as: 'pengurus'
});

// Asatid - Santri
db.Asatid.belongsTo(db.Santri, {
    foreignKey: 'santri_id',
    as: 'santri'
});
db.Santri.hasMany(db.Asatid, {
    foreignKey: 'santri_id',
    as: 'asatidHistory'
});

// Kafil - Santri
db.Kafil.belongsTo(db.Santri, {
    foreignKey: 'santri_id',
    as: 'santri'
});
db.Santri.hasMany(db.Kafil, {
    foreignKey: 'santri_id',
    as: 'kafil'
});

// Presensi Associations
// PresensiSetting - Presensi
db.Presensi.belongsTo(db.PresensiSetting, {
    foreignKey: 'presensi_setting_id',
    as: 'setting'
});
db.PresensiSetting.hasMany(db.Presensi, {
    foreignKey: 'presensi_setting_id',
    as: 'presensi'
});

// Presensi - Kamar
db.Presensi.belongsTo(db.Kamar, {
    foreignKey: 'kamar_id',
    as: 'kamar'
});
db.Kamar.hasMany(db.Presensi, {
    foreignKey: 'kamar_id',
    as: 'presensi'
});

// Presensi - Pengurus
db.Presensi.belongsTo(db.Pengurus, {
    foreignKey: 'pengurus_id',
    as: 'pengurus'
});
db.Pengurus.hasMany(db.Presensi, {
    foreignKey: 'pengurus_id',
    as: 'presensi'
});

// Presensi - PresensiDetail
db.PresensiDetail.belongsTo(db.Presensi, {
    foreignKey: 'presensi_id',
    as: 'presensi'
});
db.Presensi.hasMany(db.PresensiDetail, {
    foreignKey: 'presensi_id',
    as: 'details'
});

// PresensiDetail - Santri
db.PresensiDetail.belongsTo(db.Santri, {
    foreignKey: 'santri_id',
    as: 'santri'
});
db.Santri.hasMany(db.PresensiDetail, {
    foreignKey: 'santri_id',
    as: 'presensiDetails'
});

// JenisIzin - IzinSantri
db.JenisIzin.hasMany(db.IzinSantri, {
    foreignKey: 'jenis_izin_id',
    as: 'izinSantri'
});
db.IzinSantri.belongsTo(db.JenisIzin, {
    foreignKey: 'jenis_izin_id',
    as: 'jenisIzin'
});

// IzinSantri - Santri
db.IzinSantri.belongsTo(db.Santri, {
    foreignKey: 'santri_id',
    as: 'santri'
});
db.Santri.hasMany(db.IzinSantri, {
    foreignKey: 'santri_id',
    as: 'izinSantri'
});

// IzinSantri - Pengurus
db.IzinSantri.belongsTo(db.Pengurus, {
    foreignKey: 'pengurus_id',
    as: 'pengurus'
});
db.Pengurus.hasMany(db.IzinSantri, {
    foreignKey: 'pengurus_id',
    as: 'izinSantri'
});

module.exports = db;
