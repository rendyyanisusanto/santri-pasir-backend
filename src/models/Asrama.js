module.exports = (sequelize, DataTypes) => {
    const Asrama = sequelize.define('Asrama', {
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
        }
    }, {
        tableName: 'asrama',
        timestamps: false
    });

    return Asrama;
};
