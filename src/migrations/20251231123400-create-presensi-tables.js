'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        // 1. Create presensi_setting table
        await queryInterface.createTable('presensi_setting', {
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
            jam_mulai: {
                type: Sequelize.TIME,
                allowNull: true
            },
            jam_selesai: {
                type: Sequelize.TIME,
                allowNull: true
            },
            is_aktif: {
                type: Sequelize.BOOLEAN,
                defaultValue: true
            },
            created_at: {
                type: Sequelize.DATE,
                allowNull: false,
                defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
            },
            updated_at: {
                type: Sequelize.DATE,
                allowNull: false,
                defaultValue: Sequelize.literal('CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP')
            }
        });

        // 2. Create presensi table
        await queryInterface.createTable('presensi', {
            id: {
                type: Sequelize.INTEGER,
                primaryKey: true,
                autoIncrement: true
            },
            tanggal: {
                type: Sequelize.DATEONLY,
                allowNull: false
            },
            presensi_setting_id: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'presensi_setting',
                    key: 'id'
                },
                onUpdate: 'CASCADE',
                onDelete: 'RESTRICT'
            },
            kamar_id: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'kamar',
                    key: 'id'
                },
                onUpdate: 'CASCADE',
                onDelete: 'RESTRICT'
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
                type: Sequelize.DATE,
                allowNull: false,
                defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
            },
            updated_at: {
                type: Sequelize.DATE,
                allowNull: false,
                defaultValue: Sequelize.literal('CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP')
            }
        });

        // 3. Create presensi_detail table
        await queryInterface.createTable('presensi_detail', {
            id: {
                type: Sequelize.INTEGER,
                primaryKey: true,
                autoIncrement: true
            },
            presensi_id: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'presensi',
                    key: 'id'
                },
                onUpdate: 'CASCADE',
                onDelete: 'CASCADE'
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
            status: {
                type: Sequelize.ENUM('HADIR', 'IZIN', 'SAKIT', 'ALPHA'),
                allowNull: false,
                defaultValue: 'ALPHA'
            },
            keterangan: {
                type: Sequelize.TEXT,
                allowNull: true
            },
            created_at: {
                type: Sequelize.DATE,
                allowNull: false,
                defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
            },
            updated_at: {
                type: Sequelize.DATE,
                allowNull: false,
                defaultValue: Sequelize.literal('CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP')
            }
        });

        // Add indexes for better performance
        await queryInterface.addIndex('presensi', ['tanggal', 'kamar_id', 'presensi_setting_id'], {
            name: 'idx_presensi_unique',
            unique: true
        });
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.dropTable('presensi_detail');
        await queryInterface.dropTable('presensi');
        await queryInterface.dropTable('presensi_setting');
    }
};
