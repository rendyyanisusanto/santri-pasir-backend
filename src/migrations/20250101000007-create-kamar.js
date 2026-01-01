'use strict';

module.exports = {
    up: async (queryInterface, Sequelize) => {
        await queryInterface.createTable('kamar', {
            id: {
                type: Sequelize.INTEGER,
                primaryKey: true,
                autoIncrement: true
            },
            kode: {
                type: Sequelize.STRING,
                allowNull: false,
                unique: true
            },
            nama: {
                type: Sequelize.STRING,
                allowNull: false
            },
            asrama_id: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'asrama',
                    key: 'id'
                },
                onUpdate: 'CASCADE',
                onDelete: 'RESTRICT'
            }
        });
    },

    down: async (queryInterface, Sequelize) => {
        await queryInterface.dropTable('kamar');
    }
};
