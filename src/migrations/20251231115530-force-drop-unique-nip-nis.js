'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        // Drop all unique constraints and indexes for nip
        const transaction = await queryInterface.sequelize.transaction();

        try {
            // First, check and drop any unique constraints
            await queryInterface.sequelize.query(
                `ALTER TABLE santri DROP INDEX IF EXISTS nip`,
                { transaction }
            );

            await queryInterface.sequelize.query(
                `ALTER TABLE santri DROP INDEX IF EXISTS santri_nip`,
                { transaction }
            );

            await queryInterface.sequelize.query(
                `ALTER TABLE santri DROP INDEX IF EXISTS nis`,
                { transaction }
            );

            await queryInterface.sequelize.query(
                `ALTER TABLE santri DROP INDEX IF EXISTS santri_nis`,
                { transaction }
            );

            await transaction.commit();
            console.log('Successfully dropped all unique indexes for nip and nis');
        } catch (error) {
            await transaction.rollback();
            console.log('Error dropping indexes:', error.message);
        }
    },

    async down(queryInterface, Sequelize) {
        // Re-create unique index for nip
        await queryInterface.addIndex('santri', ['nip'], {
            unique: true,
            name: 'nip'
        });

        // Re-create unique index for nis
        await queryInterface.addIndex('santri', ['nis'], {
            unique: true,
            name: 'nis'
        });
    }
};
