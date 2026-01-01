module.exports = (sequelize, DataTypes) => {
    const KelasTahfidz = sequelize.define('KelasTahfidz', {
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
        tableName: 'kelas_tahfidz',
        timestamps: false
    });

    return KelasTahfidz;
};
