module.exports = (sequelize, DataTypes) => {
    const PresensiDetail = sequelize.define('PresensiDetail', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        presensi_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: 'presensi',
                key: 'id'
            }
        },
        santri_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: 'santri',
                key: 'id'
            }
        },
        status: {
            type: DataTypes.ENUM('HADIR', 'IZIN', 'SAKIT', 'ALPHA'),
            allowNull: false,
            defaultValue: 'ALPHA'
        },
        keterangan: {
            type: DataTypes.TEXT,
            allowNull: true
        }
    }, {
        tableName: 'presensi_detail',
        timestamps: true,
        underscored: true
    });

    return PresensiDetail;
};
