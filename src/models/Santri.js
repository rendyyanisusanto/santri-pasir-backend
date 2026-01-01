module.exports = (sequelize, DataTypes) => {
    const Santri = sequelize.define('Santri', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        nip: {
            type: DataTypes.STRING,
            allowNull: false
        },
        nis: {
            type: DataTypes.STRING,
            allowNull: true
        },
        nik: {
            type: DataTypes.STRING
        },
        nama: {
            type: DataTypes.STRING,
            allowNull: false
        },
        jenis_kelamin: {
            type: DataTypes.STRING(1)
        },
        tempat_lahir: {
            type: DataTypes.STRING
        },
        tanggal_lahir: {
            type: DataTypes.DATEONLY
        },
        alamat: {
            type: DataTypes.TEXT
        },
        nama_ayah: {
            type: DataTypes.STRING
        },
        nama_ibu: {
            type: DataTypes.STRING
        },
        wali: {
            type: DataTypes.STRING
        },
        no_hp_santri: {
            type: DataTypes.STRING
        },
        no_hp_ayah: {
            type: DataTypes.STRING
        },
        no_hp_ibu: {
            type: DataTypes.STRING
        },
        anak_ke: {
            type: DataTypes.INTEGER
        },
        jumlah_saudara: {
            type: DataTypes.INTEGER
        },
        foto: {
            type: DataTypes.TEXT
        },
        tanggal_masuk: {
            type: DataTypes.DATEONLY
        },
        created_by: {
            type: DataTypes.INTEGER
        },
        updated_by: {
            type: DataTypes.INTEGER
        },
        deleted_by: {
            type: DataTypes.INTEGER
        },
        delete_reason: {
            type: DataTypes.TEXT
        }
    }, {
        tableName: 'santri',
        timestamps: true,
        paranoid: true, // Enables soft delete
        createdAt: 'created_at',
        updatedAt: 'updated_at',
        deletedAt: 'deleted_at',
        underscored: true
    });

    return Santri;
};
