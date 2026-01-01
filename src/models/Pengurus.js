module.exports = (sequelize, DataTypes) => {
    const Pengurus = sequelize.define('Pengurus', {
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
        bidang_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: 'bidang',
                key: 'id'
            }
        },
        kamar_id: {
            type: DataTypes.INTEGER,
            allowNull: true,
            references: {
                model: 'kamar',
                key: 'id'
            }
        },
        asrama_id: {
            type: DataTypes.INTEGER,
            allowNull: true,
            references: {
                model: 'asrama',
                key: 'id'
            }
        },
        status_aktif: {
            type: DataTypes.BOOLEAN,
            defaultValue: true
        }
    }, {
        tableName: 'pengurus',
        timestamps: false
    });

    return Pengurus;
};
