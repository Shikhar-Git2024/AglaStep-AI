const roleService = require('../services/role/roleService');
const { sendSuccess, sendError } = require('../utils/responseHandler');

const getRoles = async (req, res) => {
  try {
    const roles = await roleService.getAllRoles();
    return sendSuccess(res, roles);
  } catch (error) {
    return sendError(res, error.message, 500);
  }
};

const getRoleById = async (req, res) => {
  try {
    const role = await roleService.getRoleById(req.params.id);
    if (!role) return sendError(res, 'Role not found', 404);
    return sendSuccess(res, role);
  } catch (error) {
    return sendError(res, error.message, 500);
  }
};

module.exports = {
  getRoles,
  getRoleById,
};
