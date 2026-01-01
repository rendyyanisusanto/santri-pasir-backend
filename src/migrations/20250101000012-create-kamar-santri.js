'use strict';

module.exports = {
    up: async (queryInterface, Sequelize) => {
        await queryInterface.createTable('kamar_santri', {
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
            kamar_id: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'kamar',
                    key: 'id'
                },
                onUpdate: 'CASCADE',
                onDelete: 'RESTRICT'
            },
            tahun: {
                type: Sequelize.INTEGER,
                allowNull: false
            }
        });
    },

    down: async (queryInterface, Sequelize) => {
        await queryInterface.dropTable('kamar_santri');
    }
};
