const repository = require('./kamar-santri.repository');
const { sequelize } = require('../../models');

class KamarSantriService {
    async getAll(page = 1, limit = 10, filters = {}) {
        return await repository.findAll(page, limit, filters);
    }

    async getById(id) {
        const kamarSantri = await repository.findById(id);
        if (!kamarSantri) {
            throw new Error('Kamar Santri not found');
        }
        return kamarSantri;
    }

    async createItem(data) {
        // Check if assignment already exists
        const existing = await repository.findOne({
            santri_id: data.santri_id,
            kamar_id: data.kamar_id,
            tahun: data.tahun
        });

        if (existing) {
            throw new Error('Santri sudah ditugaskan ke kamar ini pada tahun yang sama');
        }

        const kamarSantri = await repository.create(data);
        return await repository.findById(kamarSantri.id);
    }

    async createBulkItems(items) {
        // Use transaction for bulk insert
        const transaction = await sequelize.transaction();

        try {
            // Validate no duplicates in the batch
            const uniqueCheck = new Set();
            for (const item of items) {
                const key = `${item.santri_id}-${item.kamar_id}-${item.tahun}`;
                if (uniqueCheck.has(key)) {
                    throw new Error('Data duplikat ditemukan dalam batch');
                }
                uniqueCheck.add(key);

                // Check if assignment already exists in database
                const existing = await repository.findOne({
                    santri_id: item.santri_id,
                    kamar_id: item.kamar_id,
                    tahun: item.tahun
                });

                if (existing) {
                    throw new Error(`Santri ID ${item.santri_id} sudah ditugaskan ke kamar ini pada tahun ${item.tahun}`);
                }
            }

            const result = await repository.bulkCreate(items, { transaction });
            await transaction.commit();

            // Fetch created items with relations
            const createdIds = result.map(r => r.id);
            const created = await Promise.all(
                createdIds.map(id => repository.findById(id))
            );

            return created;
        } catch (error) {
            await transaction.rollback();
            throw error;
        }
    }

    async updateItem(id, data) {
        const kamarSantri = await repository.findById(id);
        if (!kamarSantri) {
            throw new Error('Kamar Santri not found');
        }

        // Check if new assignment conflicts
        if (data.santri_id || data.kamar_id || data.tahun) {
            const existing = await repository.findOne({
                santri_id: data.santri_id || kamarSantri.santri_id,
                kamar_id: data.kamar_id || kamarSantri.kamar_id,
                tahun: data.tahun || kamarSantri.tahun
            });

            if (existing && existing.id !== parseInt(id)) {
                throw new Error('Santri sudah ditugaskan ke kamar ini pada tahun yang sama');
            }
        }

        await repository.update(id, data);
        return await repository.findById(id);
    }

    async deleteItem(id) {
        const kamarSantri = await repository.findById(id);
        if (!kamarSantri) {
            throw new Error('Kamar Santri not found');
        }

        await repository.delete(id);
        return true;
    }
}

module.exports = new KamarSantriService();
