'use strict';

module.exports = {
    up: async (queryInterface, Sequelize) => {
        await queryInterface.createTable('pendidikan_santri', {
            id: {
                type: Sequelize.INTEGER,
                primaryKey: true,
                autoIncrement: true
            },
            santri_id: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'santri',
                    key: 'id'
                },
                onUpdate: 'CASCADE',
                onDelete: 'CASCADE'
            },
            kelas_madin_id: {
                type: Sequelize.INTEGER,
                references: {
                    model: 'kelas_madin',
                    key: 'id'
                },
                onUpdate: 'CASCADE',
                onDelete: 'SET NULL'
            },
            kelas_tahfidz_id: {
                type: Sequelize.INTEGER,
                references: {
                    model: 'kelas_tahfidz',
                    key: 'id'
                },
                onUpdate: 'CASCADE',
                onDelete: 'SET NULL'
            },
            sekolah_id: {
                type: Sequelize.INTEGER,
                references: {
                    model: 'sekolah',
                    key: 'id'
                },
                onUpdate: 'CASCADE',
                onDelete: 'SET NULL'
            }
        });
    },

    down: async (queryInterface, Sequelize) => {
        await queryInterface.dropTable('pendidikan_santri');
    }
};
