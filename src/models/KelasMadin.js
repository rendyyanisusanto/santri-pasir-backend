module.exports = (sequelize, DataTypes) => {
    const KelasMadin = sequelize.define('KelasMadin', {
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
        tableName: 'kelas_madin',
        timestamps: false
    });

    return KelasMadin;
};
