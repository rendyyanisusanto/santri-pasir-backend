module.exports = (sequelize, DataTypes) => {
    const PendidikanSantri = sequelize.define('PendidikanSantri', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        santri_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: 'santri',
                key: 'id'
            }
        },
        kelas_madin_id: {
            type: DataTypes.INTEGER,
            references: {
                model: 'kelas_madin',
                key: 'id'
            }
        },
        kelas_tahfidz_id: {
            type: DataTypes.INTEGER,
            references: {
                model: 'kelas_tahfidz',
                key: 'id'
            }
        },
        sekolah_id: {
            type: DataTypes.INTEGER,
            references: {
                model: 'sekolah',
                key: 'id'
            }
        }
    }, {
        tableName: 'pendidikan_santri',
        timestamps: false
    });

    return PendidikanSantri;
};
