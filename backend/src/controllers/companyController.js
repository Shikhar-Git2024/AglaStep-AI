const companyService = require('../services/company/companyService');
const { sendSuccess, sendError } = require('../utils/responseHandler');

const getCompanies = async (req, res) => {
  try {
    const companies = await companyService.getAllCompanies();
    return sendSuccess(res, companies);
  } catch (error) {
    return sendError(res, error.message, 500);
  }
};

const getCompanyById = async (req, res) => {
  try {
    const company = await companyService.getCompanyById(req.params.id);
    if (!company) return sendError(res, 'Company not found', 404);
    return sendSuccess(res, company);
  } catch (error) {
    return sendError(res, error.message, 500);
  }
};

module.exports = {
  getCompanies,
  getCompanyById,
};
