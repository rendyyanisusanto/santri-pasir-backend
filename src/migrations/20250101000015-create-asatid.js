'use strict';

module.exports = {
    up: async (queryInterface, Sequelize) => {
        await queryInterface.createTable('asatid', {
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
            status_aktif: {
                type: Sequelize.BOOLEAN,
                defaultValue: true
            }
        });
    },

    down: async (queryInterface, Sequelize) => {
        await queryInterface.dropTable('asatid');
    }
};
