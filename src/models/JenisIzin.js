const { Model, DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    class JenisIzin extends Model {
        static associate(models) {
            // Association with IzinSantri
            JenisIzin.hasMany(models.IzinSantri, {
                foreignKey: 'jenis_izin_id',
                as: 'izinSantri'
            });
        }
    }

    JenisIzin.init({
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        nama: {
            type: DataTypes.STRING,
            allowNull: false
        },
        is_aktif: {
            type: DataTypes.BOOLEAN,
            defaultValue: true
        }
    }, {
        sequelize,
        modelName: 'JenisIzin',
        tableName: 'jenis_izin',
        timestamps: true,
        createdAt: 'created_at',
        updatedAt: 'updated_at'
    });

    return JenisIzin;
};
