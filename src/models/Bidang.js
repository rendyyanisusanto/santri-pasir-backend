module.exports = (sequelize, DataTypes) => {
    const Bidang = sequelize.define('Bidang', {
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
        scope_type: {
            type: DataTypes.STRING,
            allowNull: false,
            defaultValue: 'NONE',
            validate: {
                isIn: [['NONE', 'KAMAR', 'ASRAMA']]
            }
        }
    }, {
        tableName: 'bidang',
        timestamps: false
    });

    return Bidang;
};
