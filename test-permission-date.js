require('dotenv').config();
const { User, Santri, IzinSantri, JenisIzin, sequelize } = require('./src/models');
const santriService = require('./src/modules/santri/santri.service');

async function test() {
    try {
        console.log('🧪 Starting Expired Permission Test...');

        // 1. Find a random santri
        const santri = await Santri.findOne();
        if (!santri) {
            console.log('❌ No santri found');
            return;
        }
        console.log(`👤 Testing with Santri: ${santri.nama} (ID: ${santri.id})`);

        // 2. Find a Jenis Izin
        const jenisIzin = await JenisIzin.findOne();

        // 3. Create a test permission: Jan 1 - Jan 15, 2026
        // NOTE: Dates are YYYY-MM-DD
        const start = '2026-01-01';
        const end = '2026-01-15';

        const izin = await IzinSantri.create({
            santri_id: santri.id,
            jenis_izin_id: jenisIzin.id,
            tanggal_keluar: start,
            tanggal_kembali: end,
            alasan: 'Test Expired Permission',
            status: 'DISETUJUI',
            approved_at: new Date()
        });
        console.log(`✅ Izin Created: ${start} to ${end} (ID ${izin.id})`);

        // 4. Mock Admin User
        const mockUser = {
            roles: ['ADMIN'],
            id: 1,
            santri_id: null
        };

        // 5. Test Case 1: Active Date (Jan 10) -> Should be ACTIVE
        const checkDateActive = '2026-01-10';
        console.log(`\n🔍 Checking date INSIDE range: ${checkDateActive}`);
        const resultActive = await santriService.getAllSantri(1, 10, santri.nama, null, mockUser, checkDateActive);
        const fetchedSantriActive = resultActive.data.find(s => s.id === santri.id);

        if (fetchedSantriActive && fetchedSantriActive.izinSantri && fetchedSantriActive.izinSantri.length > 0) {
            console.log('✅ PASS: Permission found for active date.');
        } else {
            console.log('❌ FAIL: Permission NOT found for active date.');
        }

        // 6. Test Case 2: Inactive Date (Jan 22) -> Should be INACTIVE
        const checkDateExpired = '2026-01-22';
        console.log(`\n🔍 Checking date OUTSIDE range: ${checkDateExpired}`);
        const resultExpired = await santriService.getAllSantri(1, 10, santri.nama, null, mockUser, checkDateExpired);
        const fetchedSantriExpired = resultExpired.data.find(s => s.id === santri.id);

        if (fetchedSantriExpired && fetchedSantriExpired.izinSantri && fetchedSantriExpired.izinSantri.length > 0) {
            console.log('❌ FAIL: Permission found for EXPIRED date! (Bug Reproduced)');
            console.log('Izin Data:', fetchedSantriExpired.izinSantri[0].toJSON());
        } else {
            console.log('✅ PASS: Permission NOT found for expired date.');
        }

        // Cleanup
        await izin.destroy();
        console.log('\n🧹 Cleanup done.');

    } catch (error) {
        console.error('❌ Error:', error);
    }
    process.exit();
}

test();
