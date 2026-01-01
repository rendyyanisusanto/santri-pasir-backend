const repository = require('./kelas-tahfidz.repository');
const getAll = async (page, limit, search) => await repository.findAll(page, limit, search);
const getById = async (id) => {
    const item = await repository.findById(id);
    if (!item) throw new Error('KelasTahfidz not found');
    return item;
};
const createItem = async (data) => await repository.create(data);
const updateItem = async (id, data) => {
    const item = await repository.update(id, data);
    if (!item) throw new Error('KelasTahfidz not found');
    return item;
};
const deleteItem = async (id) => {
    const result = await repository.remove(id);
    if (!result) throw new Error('KelasTahfidz not found');
    return true;
};
module.exports = { getAll, getById, createItem, updateItem, deleteItem };
