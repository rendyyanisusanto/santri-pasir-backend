const app = require('./app');
const db = require('./models');
const env = require('./config/env');

const PORT = env.port;

// Database connection and server startup
const startServer = async () => {
    try {
        // Test database connection
        await db.sequelize.authenticate();
        console.log('✓ Database connection established successfully');

        // Start server - listen on all interfaces to allow network access
        app.listen(PORT, '0.0.0.0', () => {
            console.log(`✓ Server is running on port ${PORT}`);
            console.log(`✓ Environment: ${env.nodeEnv}`);
            console.log(`✓ Local API URL: http://localhost:${PORT}/api`);
            console.log(`✓ Network API URL: http://10.107.134.111:${PORT}/api`);
            console.log('\n📋 Available endpoints:');
            console.log('   🔐 Authentication:');
            console.log('      POST   /api/auth/login');
            console.log('      POST   /api/auth/refresh');
            console.log('      POST   /api/auth/logout');
            console.log('\n   👥 Master Data:');
            console.log('      GET    /api/santri');
            console.log('      GET    /api/asrama');
            console.log('      GET    /api/kamar');
            console.log('      GET    /api/sekolah');
            console.log('      GET    /api/kelas-madin');
            console.log('      GET    /api/kelas-tahfidz');
            console.log('      GET    /api/bidang');
            console.log('\n   📊 Organisasi:');
            console.log('      GET    /api/asatid');
            console.log('      GET    /api/pengurus');
            console.log('      GET    /api/kafil');
            console.log('\n   ℹ️  Info:');
            console.log('      GET    /api (API documentation)');
            console.log('      GET    /api/health (Health check)');
        });
    } catch (error) {
        console.error('✗ Unable to start server:', error);
        process.exit(1);
    }
};

startServer();
