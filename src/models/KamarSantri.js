module.exports = (sequelize, DataTypes) => {
    const KamarSantri = sequelize.define('KamarSantri', {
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
        kamar_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: 'kamar',
                key: 'id'
            }
        },
        tahun: {
            type: DataTypes.INTEGER,
            allowNull: false
        }
    }, {
        tableName: 'kamar_santri',
        timestamps: false
    });

    return KamarSantri;
};
