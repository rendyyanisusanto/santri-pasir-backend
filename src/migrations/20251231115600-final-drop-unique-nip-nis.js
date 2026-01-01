'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        const transaction = await queryInterface.sequelize.transaction();

        try {
            // Get all indexes on santri table
            const [indexes] = await queryInterface.sequelize.query(
                `SHOW INDEX FROM santri WHERE Key_name != 'PRIMARY'`,
                { transaction }
            );

            // Drop each unique index for nip and nis
            for (const index of indexes) {
                if (index.Key_name === 'nip' || index.Key_name === 'santri_nip' ||
                    index.Key_name === 'nis' || index.Key_name === 'santri_nis') {
                    await queryInterface.sequelize.query(
                        `ALTER TABLE santri DROP INDEX \`${index.Key_name}\``,
                        { transaction }
                    );
                    console.log(`Dropped index: ${index.Key_name}`);
                }
            }

            await transaction.commit();
            console.log('Successfully dropped all unique indexes for nip and nis');
        } catch (error) {
            await transaction.rollback();
            console.log('Error dropping indexes:', error.message);
            throw error;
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
