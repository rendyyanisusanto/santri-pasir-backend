module.exports = (sequelize, DataTypes) => {
    const Kamar = sequelize.define('Kamar', {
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
        asrama_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: 'asrama',
                key: 'id'
            }
        }
    }, {
        tableName: 'kamar',
        timestamps: false
    });

    return Kamar;
};
