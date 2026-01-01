module.exports = (sequelize, DataTypes) => {
    const Sekolah = sequelize.define('Sekolah', {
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
        tableName: 'sekolah',
        timestamps: false
    });

    return Sekolah;
};
