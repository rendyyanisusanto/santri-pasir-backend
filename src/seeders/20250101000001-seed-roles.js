'use strict';

module.exports = {
    up: async (queryInterface, Sequelize) => {
        await queryInterface.bulkInsert('roles', [
            {
                kode: 'ADMIN',
                nama: 'Administrator'
            },
            {
                kode: 'SANTRI',
                nama: 'Santri'
            },
            {
                kode: 'PENGURUS',
                nama: 'Pengurus Organisasi'
            },
            {
                kode: 'ASATID',
                nama: 'Asatid (Guru)'
            },
            {
                kode: 'KAFIL',
                nama: 'Kafil (Wali/Sponsor)'
            }
        ], {});
    },

    down: async (queryInterface, Sequelize) => {
        await queryInterface.bulkDelete('roles', null, {});
    }
};
