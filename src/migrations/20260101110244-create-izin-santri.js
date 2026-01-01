'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('izin_santri', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      santri_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'santri',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'RESTRICT'
      },
      jenis_izin_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'jenis_izin',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'RESTRICT'
      },
      tanggal_keluar: {
        type: Sequelize.DATEONLY,
        allowNull: false
      },
      tanggal_kembali: {
        type: Sequelize.DATEONLY,
        allowNull: true
      },
      alasan: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      status: {
        type: Sequelize.ENUM('PENGAJUAN', 'DISETUJUI', 'DITOLAK', 'SELESAI'),
        defaultValue: 'PENGAJUAN'
      },
      pengurus_id: {
        type: Sequelize.INTEGER,
        allowNull: true,
        references: {
          model: 'pengurus',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL'
      },
      created_at: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      },
      approved_at: {
        type: Sequelize.DATE,
        allowNull: true
      },
      updated_at: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP')
      }
    });

    // Add indexes for better query performance
    await queryInterface.addIndex('izin_santri', ['santri_id']);
    await queryInterface.addIndex('izin_santri', ['status']);
    await queryInterface.addIndex('izin_santri', ['tanggal_keluar']);
    await queryInterface.addIndex('izin_santri', ['jenis_izin_id']);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('izin_santri');
  }
};
