'use strict';

const bcrypt = require('bcrypt');

module.exports = {
    up: async (queryInterface, Sequelize) => {
        // Hash password for admin
        const hashedPassword = await bcrypt.hash('admin123', 10);

        // Insert admin user
        await queryInterface.bulkInsert('users', [{
            username: 'admin',
            email: 'admin@santripasir.com',
            password: hashedPassword,
            santri_id: null,
            is_active: true,
            last_login_at: null,
            created_at: new Date(),
            updated_at: new Date()
        }], {});

        // Get the inserted user ID
        const [users] = await queryInterface.sequelize.query(
            `SELECT id FROM users WHERE username = 'admin'`
        );

        // Get ADMIN role ID
        const [roles] = await queryInterface.sequelize.query(
            `SELECT id FROM roles WHERE kode = 'ADMIN'`
        );

        if (users.length > 0 && roles.length > 0) {
            // Assign ADMIN role to admin user
            await queryInterface.bulkInsert('user_roles', [{
                user_id: users[0].id,
                role_id: roles[0].id,
                created_at: new Date()
            }], {});
        }
    },

    down: async (queryInterface, Sequelize) => {
        await queryInterface.bulkDelete('user_roles', {
            user_id: (await queryInterface.sequelize.query(
                `SELECT id FROM users WHERE username = 'admin'`
            ))[0][0]?.id
        }, {});
        await queryInterface.bulkDelete('users', { username: 'admin' }, {});
    }
};
