module.exports = (sequelize, DataTypes) => {
    const Presensi = sequelize.define('Presensi', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        tanggal: {
            type: DataTypes.DATEONLY,
            allowNull: false
        },
        presensi_setting_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: 'presensi_setting',
                key: 'id'
            }
        },
        kamar_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: 'kamar',
                key: 'id'
            }
        },
        pengurus_id: {
            type: DataTypes.INTEGER,
            allowNull: true,
            references: {
                model: 'pengurus',
                key: 'id'
            }
        }
    }, {
        tableName: 'presensi',
        timestamps: true,
        underscored: true
    });

    return Presensi;
};
