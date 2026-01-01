module.exports = (sequelize, DataTypes) => {
    const Asatid = sequelize.define('Asatid', {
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
        status_aktif: {
            type: DataTypes.BOOLEAN,
            defaultValue: true
        }
    }, {
        tableName: 'asatid',
        timestamps: false
    });

    return Asatid;
};
