'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    // Remove unique constraint from nip
    await queryInterface.changeColumn('santri', 'nip', {
      type: Sequelize.STRING,
      allowNull: false,
      unique: false
    });

    // Remove unique constraint from nis
    await queryInterface.changeColumn('santri', 'nis', {
      type: Sequelize.STRING,
      allowNull: true,
      unique: false
    });
  },

  async down(queryInterface, Sequelize) {
    // Re-add unique constraint to nip
    await queryInterface.changeColumn('santri', 'nip', {
      type: Sequelize.STRING,
      allowNull: false,
      unique: true
    });

    // Re-add unique constraint to nis
    await queryInterface.changeColumn('santri', 'nis', {
      type: Sequelize.STRING,
      allowNull: true,
      unique: true
    });
  }
};
