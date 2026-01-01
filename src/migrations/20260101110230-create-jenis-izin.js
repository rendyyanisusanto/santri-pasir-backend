'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('jenis_izin', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      nama: {
        type: Sequelize.STRING,
        allowNull: false
      },
      is_aktif: {
        type: Sequelize.BOOLEAN,
        defaultValue: true
      },
      created_at: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      },
      updated_at: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP')
      }
    });

    // Seed default jenis izin
    await queryInterface.bulkInsert('jenis_izin', [
      { nama: 'PULANG', is_aktif: true },
      { nama: 'SAKIT', is_aktif: true },
      { nama: 'KELUARGA', is_aktif: true },
      { nama: 'LAINNYA', is_aktif: true }
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('jenis_izin');
  }
};
