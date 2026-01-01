const santriRepository = require('./santri.repository');

/**
 * Get all santri
 */
const { Pengurus } = require('../../models');

/**
 * Get all santri
 */
const getAllSantri = async (page, limit, search, kamarId, user = null, checkDate = null) => {
    let filterKamarId = kamarId; // Default from query param
    let filterAsramaId = null;

    // Role-based filtering
    if (user && user.roles) {
        // Map roles safely
        const roles = user.roles.map(r => {
            if (typeof r === 'string') return r;
            return r.kode || r.nama;
        });

        const isAdmin = roles.includes('ADMIN');
        const isAsrama = roles.includes('ASRAMA');
        const isKetuaKamar = roles.includes('KETUA_KAMAR');

        // ADMIN sees all (except if explicitly filtering via query params, which is preserved in filterKamarId default)
        if (isAdmin) {
            // unrestricted
        }
        else {
            // Get Pengurus data for scoping
            const pengurus = await Pengurus.findOne({ where: { santri_id: user.santri_id } });

            if (isAsrama) {
                if (pengurus && pengurus.asrama_id) {
                    filterAsramaId = pengurus.asrama_id;
                } else {
                    // Has role but no scope defined -> Block access (show empty)
                    filterAsramaId = -1;
                }
            }
            else if (isKetuaKamar) {
                if (pengurus && pengurus.kamar_id) {
                    filterKamarId = pengurus.kamar_id;
                } else {
                    // Has role but no scope defined -> Block access (show empty)
                    filterKamarId = -1;
                }
            }
        }
    }

    // Pass filters to repository
    return await santriRepository.findAll(page, limit, search, filterKamarId, filterAsramaId, checkDate);
};

/**
 * Get santri by ID
 */
const getSantriById = async (id) => {
    const santri = await santriRepository.findById(id);
    if (!santri) {
        throw new Error('Santri not found');
    }
    return santri;
};

/**
 * Create new santri
 */
const createSantri = async (data, userId) => {
    return await santriRepository.create(data, userId);
};

/**
 * Update santri
 */
const updateSantri = async (id, data, userId) => {
    const santri = await santriRepository.update(id, data, userId);
    if (!santri) {
        throw new Error('Santri not found');
    }
    return santri;
};

/**
 * Delete santri (soft delete)
 */
const deleteSantri = async (id, userId, reason) => {
    const result = await santriRepository.remove(id, userId, reason);
    if (!result) {
        throw new Error('Santri not found');
    }
    return true;
};

/**
 * Parse and validate import data
 */
const parseAndValidateImport = async (fileBuffer, filename) => {
    const XLSX = require('xlsx');

    let jsonData = [];

    // Parse based on file extension
    if (filename.endsWith('.csv')) {
        const workbook = XLSX.read(fileBuffer, { type: 'buffer' });
        const sheetName = workbook.SheetNames[0];
        jsonData = XLSX.utils.sheet_to_json(workbook.Sheets[sheetName]);
    } else {
        // Excel files (.xlsx, .xls)
        const workbook = XLSX.read(fileBuffer);
        const sheetName = workbook.SheetNames[0];
        jsonData = XLSX.utils.sheet_to_json(workbook.Sheets[sheetName]);
    }

    const results = {
        total: jsonData.length,
        valid: 0,
        invalid: 0,
        duplicate: 0,
        rows: []
    };

    // Check for duplicate NIPs within the file itself
    const nipCounts = {};
    const nipRows = {};
    jsonData.forEach((row, index) => {
        if (row.NIP && String(row.NIP).trim() !== '') {
            const nip = String(row.NIP).trim();
            nipCounts[nip] = (nipCounts[nip] || 0) + 1;
            if (!nipRows[nip]) {
                nipRows[nip] = [];
            }
            nipRows[nip].push(index + 1);
        }
    });

    // Validate each row
    for (let i = 0; i < jsonData.length; i++) {
        const row = jsonData[i];
        const rowNumber = i + 1;
        const errors = [];

        // Validate required fields: NIP, Nama, Jenis Kelamin
        if (!row.NIP || String(row.NIP).trim() === '') {
            errors.push('NIP wajib diisi');
        }
        if (!row.Nama || String(row.Nama).trim() === '') {
            errors.push('Nama wajib diisi');
        }
        if (!row['Jenis Kelamin'] || String(row['Jenis Kelamin']).trim() === '') {
            errors.push('Jenis Kelamin wajib diisi');
        }

        // Validate jenis kelamin format
        if (row['Jenis Kelamin']) {
            const jenisKelamin = String(row['Jenis Kelamin']).toUpperCase();
            if (jenisKelamin !== 'L' && jenisKelamin !== 'P') {
                errors.push('Jenis Kelamin harus L atau P');
            }
        }

        // Validate numbers if provided
        if (row['Anak Ke'] && isNaN(Number(row['Anak Ke']))) {
            errors.push('Anak Ke harus berupa angka');
        }
        if (row['Jumlah Saudara'] && isNaN(Number(row['Jumlah Saudara']))) {
            errors.push('Jumlah Saudara harus berupa angka');
        }

        // Check for duplicates
        let isDuplicate = false;
        let duplicateInfo = '';

        if (row.NIP && String(row.NIP).trim() !== '') {
            const nip = String(row.NIP).trim();

            // Check for duplicates within the uploaded file
            if (nipCounts[nip] > 1) {
                isDuplicate = true;
                const otherRows = nipRows[nip].filter(r => r !== rowNumber);
                duplicateInfo = `NIP "${nip}" duplikat dalam file di baris: ${nipRows[nip].join(', ')}`;
            }
            // Check for duplicates in database (by NIP)
            else {
                const existing = await santriRepository.findByNip(nip);
                if (existing) {
                    isDuplicate = true;
                    duplicateInfo = `NIP "${nip}" sudah ada di database`;
                }
            }
        }

        if (isDuplicate && duplicateInfo) {
            errors.push(duplicateInfo);
        }

        // Map data to database columns
        const data = {
            nip: row.NIP ? String(row.NIP).trim() : null,
            nis: row.NIS && String(row.NIS).trim() !== '' ? String(row.NIS).trim() : null,
            nik: row.NIK && String(row.NIK).trim() !== '' ? String(row.NIK).trim() : null,
            nama: row.Nama ? String(row.Nama).trim() : null,
            jenis_kelamin: row['Jenis Kelamin'] ? String(row['Jenis Kelamin']).toUpperCase() : null,
            tempat_lahir: row['Tempat Lahir'] || null,
            tanggal_lahir: row['Tanggal Lahir'] && String(row['Tanggal Lahir']).trim() !== '' ? row['Tanggal Lahir'] : null,
            alamat: row.Alamat || null,
            nama_ayah: row['Nama Ayah'] || null,
            nama_ibu: row['Nama Ibu'] || null,
            wali: row.Wali || null,
            no_hp_santri: row['No HP Santri'] || null,
            no_hp_ayah: row['No HP Ayah'] || null,
            no_hp_ibu: row['No HP Ibu'] || null,
            anak_ke: row['Anak Ke'] && String(row['Anak Ke']).trim() !== '' ? Number(row['Anak Ke']) : null,
            jumlah_saudara: row['Jumlah Saudara'] && String(row['Jumlah Saudara']).trim() !== '' ? Number(row['Jumlah Saudara']) : null,
            tanggal_masuk: row['Tanggal Masuk'] && String(row['Tanggal Masuk']).trim() !== '' ? row['Tanggal Masuk'] : null
        };

        // Determine status
        let status = 'valid';
        if (errors.length > 0) {
            status = 'invalid';
            results.invalid++;
        } else if (isDuplicate) {
            status = 'duplicate';
            errors.push('NIS sudah ada di database');
            results.duplicate++;
        } else {
            results.valid++;
        }

        results.rows.push({
            rowNumber,
            data,
            status,
            errors
        });
    }

    return results;
};

/**
 * Bulk create santri from validated import
 */
const bulkCreateSantri = async (validatedRows, userId) => {
    // Filter only valid rows
    const validRows = validatedRows.filter(row => row.status === 'valid');

    if (validRows.length === 0) {
        throw new Error('Tidak ada data valid untuk diimport');
    }

    // Additional safety: remove any potential duplicates by NIP
    const seenNips = new Set();
    const uniqueRows = validRows.filter(row => {
        const nip = row.data.nip;
        if (seenNips.has(nip)) {
            return false; // Skip duplicate
        }
        seenNips.add(nip);
        return true;
    });

    const santriData = uniqueRows.map(row => row.data);
    const result = await santriRepository.bulkCreate(santriData, userId);

    return result;
};

module.exports = {
    getAllSantri,
    getSantriById,
    createSantri,
    updateSantri,
    deleteSantri,
    parseAndValidateImport,
    bulkCreateSantri
};
