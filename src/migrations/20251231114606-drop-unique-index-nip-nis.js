'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        // Drop unique index for nip if exists
        try {
            await queryInterface.removeIndex('santri', ['nip']);
        } catch (error) {
            console.log('Index for nip might not exist or already removed');
        }

        // Drop unique index for nis if exists
        try {
            await queryInterface.removeIndex('santri', ['nis']);
        } catch (error) {
            console.log('Index for nis might not exist or already removed');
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
