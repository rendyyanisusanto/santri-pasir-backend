module.exports = (sequelize, DataTypes) => {
    const PresensiSetting = sequelize.define('PresensiSetting', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        kode: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true
        },
        nama: {
            type: DataTypes.STRING,
            allowNull: false
        },
        jam_mulai: {
            type: DataTypes.TIME,
            allowNull: true
        },
        jam_selesai: {
            type: DataTypes.TIME,
            allowNull: true
        },
        is_aktif: {
            type: DataTypes.BOOLEAN,
            defaultValue: true
        }
    }, {
        tableName: 'presensi_setting',
        timestamps: true,
        underscored: true
    });

    return PresensiSetting;
};
