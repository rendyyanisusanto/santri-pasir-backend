'use strict';

module.exports = {
    up: async (queryInterface, Sequelize) => {
        await queryInterface.createTable('santri', {
            id: {
                type: Sequelize.INTEGER,
                primaryKey: true,
                autoIncrement: true
            },
            nis: {
                type: Sequelize.STRING,
                allowNull: false,
                unique: true
            },
            nik: {
                type: Sequelize.STRING
            },
            nama: {
                type: Sequelize.STRING,
                allowNull: false
            },
            jenis_kelamin: {
                type: Sequelize.STRING(1)
            },
            tempat_lahir: {
                type: Sequelize.STRING
            },
            tanggal_lahir: {
                type: Sequelize.DATEONLY
            },
            alamat: {
                type: Sequelize.TEXT
            },
            nama_ayah: {
                type: Sequelize.STRING
            },
            nama_ibu: {
                type: Sequelize.STRING
            },
            wali: {
                type: Sequelize.STRING
            },
            no_hp_santri: {
                type: Sequelize.STRING
            },
            no_hp_ayah: {
                type: Sequelize.STRING
            },
            no_hp_ibu: {
                type: Sequelize.STRING
            },
            anak_ke: {
                type: Sequelize.INTEGER
            },
            jumlah_saudara: {
                type: Sequelize.INTEGER
            },
            foto: {
                type: Sequelize.TEXT
            },
            tanggal_masuk: {
                type: Sequelize.DATEONLY
            },
            created_at: {
                type: Sequelize.DATE,
                allowNull: false,
                defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
            },
            created_by: {
                type: Sequelize.INTEGER
            },
            updated_at: {
                type: Sequelize.DATE,
                allowNull: false,
                defaultValue: Sequelize.literal('CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP')
            },
            updated_by: {
                type: Sequelize.INTEGER
            },
            deleted_at: {
                type: Sequelize.DATE
            },
            deleted_by: {
                type: Sequelize.INTEGER
            },
            delete_reason: {
                type: Sequelize.TEXT
            }
        });
    },

    down: async (queryInterface, Sequelize) => {
        await queryInterface.dropTable('santri');
    }
};
