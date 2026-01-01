'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn('bidang', 'scope_type', {
      type: Sequelize.STRING,
      allowNull: false,
      defaultValue: 'NONE',
      comment: 'Scope type: NONE, KAMAR, or ASRAMA'
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn('bidang', 'scope_type');
  }
};
