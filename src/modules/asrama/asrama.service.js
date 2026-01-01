const asramaRepository = require('./asrama.repository');

const getAllAsrama = async (page, limit, search) => {
    return await asramaRepository.findAll(page, limit, search);
};

const getAsramaById = async (id) => {
    const asrama = await asramaRepository.findById(id);
    if (!asrama) {
        throw new Error('Asrama not found');
    }
    return asrama;
};

const createAsrama = async (data) => {
    return await asramaRepository.create(data);
};

const updateAsrama = async (id, data) => {
    const asrama = await asramaRepository.update(id, data);
    if (!asrama) {
        throw new Error('Asrama not found');
    }
    return asrama;
};

const deleteAsrama = async (id) => {
    const result = await asramaRepository.remove(id);
    if (!result) {
        throw new Error('Asrama not found');
    }
    return true;
};

module.exports = {
    getAllAsrama,
    getAsramaById,
    createAsrama,
    updateAsrama,
    deleteAsrama
};
