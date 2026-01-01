const kamarRepository = require('./kamar.repository');

const getAllKamar = async (page, limit, search, asrama_id) => {
    return await kamarRepository.findAll(page, limit, search, asrama_id);
};

const getKamarById = async (id) => {
    const kamar = await kamarRepository.findById(id);
    if (!kamar) throw new Error('Kamar not found');
    return kamar;
};

const createKamar = async (data) => {
    return await kamarRepository.create(data);
};

const updateKamar = async (id, data) => {
    const kamar = await kamarRepository.update(id, data);
    if (!kamar) throw new Error('Kamar not found');
    return kamar;
};

const deleteKamar = async (id) => {
    const result = await kamarRepository.remove(id);
    if (!result) throw new Error('Kamar not found');
    return true;
};

module.exports = { getAllKamar, getKamarById, createKamar, updateKamar, deleteKamar };
