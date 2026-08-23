const Company = require('../../models/Company');

const getAllCompanies = async () => {
  return await Company.find();
};

const getCompanyById = async (id) => {
  return await Company.findById(id);
};

module.exports = {
  getAllCompanies,
  getCompanyById,
};
