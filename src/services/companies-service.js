import * as companiesRepository from '../repositories/companies-repository.js';

const addCompany = async ({ name, location, description }) => {
  return await companiesRepository.addCompany({
    name,
    location,
    description,
  });
};

const getAllCompanies = async () => {
  return await companiesRepository.getAllCompanies();
};

const getCompanyById = async (id) => {
  return await companiesRepository.getCompanyById(id);
};

const updateCompany = async (id, { name, location, description }) => {
  return await companiesRepository.updateCompany(id, {
    name,
    location,
    description,
  });
};

const deleteCompany = async (id) => {
  return await companiesRepository.deleteCompany(id);
};

export {
  addCompany,
  getAllCompanies,
  getCompanyById,
  updateCompany,
  deleteCompany,
};
