const roleRepository = require('./role.repository');

const getAllRoles = async (page, limit, search) => {
    return await roleRepository.findAll(page, limit, search);
};

const getRoleById = async (id) => {
    return await roleRepository.findById(id);
};

const createRole = async (data) => {
    const existing = await roleRepository.findByKode(data.kode);
    if (existing) {
        throw new Error('Role dengan kode tersebut sudah ada');
    }
    return await roleRepository.create(data);
};

const updateRole = async (id, data) => {
    if (data.kode) {
        const existing = await roleRepository.findByKode(data.kode);
        if (existing && existing.id !== parseInt(id)) {
            throw new Error('Role dengan kode tersebut sudah ada');
        }
    }
    return await roleRepository.update(id, data);
};

const deleteRole = async (id) => {
    return await roleRepository.remove(id);
};

module.exports = {
    getAllRoles,
    getRoleById,
    createRole,
    updateRole,
    deleteRole
};
