const env = require('./env');

module.exports = {
    development: {
        username: env.database.user,
        password: env.database.password,
        database: env.database.name,
        host: env.database.host,
        port: env.database.port,
        dialect: 'mysql',
        logging: console.log,
        timezone: '+07:00'
    },
    test: {
        username: env.database.user,
        password: env.database.password,
        database: env.database.name + '_test',
        host: env.database.host,
        port: env.database.port,
        dialect: 'mysql',
        logging: false,
        timezone: '+07:00'
    },
    production: {
        username: env.database.user,
        password: env.database.password,
        database: env.database.name,
        host: env.database.host,
        port: env.database.port,
        dialect: 'mysql',
        logging: false,
        timezone: '+07:00',
        pool: {
            max: 5,
            min: 0,
            acquire: 30000,
            idle: 10000
        }
    }
};
