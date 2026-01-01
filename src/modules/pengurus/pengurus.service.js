const repository = require('./pengurus.repository');
const getAll = async (page, limit, status_aktif, bidang_id) => await repository.findAll(page, limit, status_aktif, bidang_id);
const getById = async (id) => {
    const item = await repository.findById(id);
    if (!item) throw new Error('Pengurus not found');
    return item;
};
const createItem = async (data) => await repository.create(data);
const updateItem = async (id, data) => {
    const item = await repository.update(id, data);
    if (!item) throw new Error('Pengurus not found');
    return item;
};
const deleteItem = async (id) => {
    const result = await repository.remove(id);
    if (!result) throw new Error('Pengurus not found');
    return true;
};
module.exports = { getAll, getById, createItem, updateItem, deleteItem };
