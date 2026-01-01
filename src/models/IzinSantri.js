const { Model, DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    class IzinSantri extends Model {
        static associate(models) {
            // Association with Santri
            IzinSantri.belongsTo(models.Santri, {
                foreignKey: 'santri_id',
                as: 'santri'
            });

            // Association with JenisIzin
            IzinSantri.belongsTo(models.JenisIzin, {
                foreignKey: 'jenis_izin_id',
                as: 'jenisIzin'
            });

            // Association with Pengurus (who approved/processed)
            IzinSantri.belongsTo(models.Pengurus, {
                foreignKey: 'pengurus_id',
                as: 'pengurus'
            });
        }
    }

    IzinSantri.init({
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        santri_id: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        jenis_izin_id: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        tanggal_keluar: {
            type: DataTypes.DATEONLY,
            allowNull: false
        },
        tanggal_kembali: {
            type: DataTypes.DATEONLY,
            allowNull: true
        },
        alasan: {
            type: DataTypes.TEXT,
            allowNull: true
        },
        status: {
            type: DataTypes.ENUM('PENGAJUAN', 'DISETUJUI', 'DITOLAK', 'SELESAI'),
            defaultValue: 'PENGAJUAN'
        },
        pengurus_id: {
            type: DataTypes.INTEGER,
            allowNull: true
        },
        approved_at: {
            type: DataTypes.DATE,
            allowNull: true
        }
    }, {
        sequelize,
        modelName: 'IzinSantri',
        tableName: 'izin_santri',
        timestamps: true,
        createdAt: 'created_at',
        updatedAt: 'updated_at'
    });

    return IzinSantri;
};
