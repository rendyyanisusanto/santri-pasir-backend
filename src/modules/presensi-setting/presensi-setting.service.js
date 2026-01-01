const presensiSettingRepository = require('./presensi-setting.repository');

const getAllPresensiSetting = async (page, limit) => {
    return await presensiSettingRepository.findAll(page, limit);
};

const getPresensiSettingById = async (id) => {
    return await presensiSettingRepository.findById(id);
};

const createPresensiSetting = async (data) => {
    return await presensiSettingRepository.create(data);
};

const updatePresensiSetting = async (id, data) => {
    return await presensiSettingRepository.update(id, data);
};

const deletePresensiSetting = async (id) => {
    return await presensiSettingRepository.remove(id);
};

module.exports = {
    getAllPresensiSetting,
    getPresensiSettingById,
    createPresensiSetting,
    updatePresensiSetting,
    deletePresensiSetting
};
