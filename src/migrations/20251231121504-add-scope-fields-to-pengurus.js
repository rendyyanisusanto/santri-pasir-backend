'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.addColumn('pengurus', 'kamar_id', {
            type: Sequelize.INTEGER,
            allowNull: true,
            references: {
                model: 'kamar',
                key: 'id'
            },
            onUpdate: 'CASCADE',
            onDelete: 'SET NULL'
        });

        await queryInterface.addColumn('pengurus', 'asrama_id', {
            type: Sequelize.INTEGER,
            allowNull: true,
            references: {
                model: 'asrama',
                key: 'id'
            },
            onUpdate: 'CASCADE',
            onDelete: 'SET NULL'
        });
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.removeColumn('pengurus', 'kamar_id');
        await queryInterface.removeColumn('pengurus', 'asrama_id');
    }
};
