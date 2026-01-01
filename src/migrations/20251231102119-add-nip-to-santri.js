'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    // Step 1: Add nip column as nullable first
    await queryInterface.addColumn('santri', 'nip', {
      type: Sequelize.STRING,
      allowNull: true,
      after: 'id'
    });

    // Step 2: Update existing records - generate NIP from NIS or auto-increment
    await queryInterface.sequelize.query(`
      UPDATE santri 
      SET nip = CONCAT('NIP-', LPAD(id, 6, '0'))
      WHERE nip IS NULL
    `);

    // Step 3: Make NIS nullable
    await queryInterface.changeColumn('santri', 'nis', {
      type: Sequelize.STRING,
      allowNull: true,
      unique: true
    });

    // Step 4: Make nip NOT NULL and add unique constraint
    await queryInterface.changeColumn('santri', 'nip', {
      type: Sequelize.STRING,
      allowNull: false,
      unique: true
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn('santri', 'nip');
  }
};
