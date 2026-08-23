const Role = require('../../models/Role');

const getAllRoles = async () => {
  return await Role.find().populate('requiredSkills');
};

const getRoleById = async (id) => {
  return await Role.findById(id).populate('requiredSkills');
};

module.exports = {
  getAllRoles,
  getRoleById,
};
