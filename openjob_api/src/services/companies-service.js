import * as companiesRepository from '../repositories/companies-repository.js';
import { invalidateCache } from '../utils/cache-invalidation.js';
import cacheKeys from '../config/cache-keys.js';

const addCompany = async ({ name, location, description, ownerId }) => {
  const company = await companiesRepository.addCompany({
    name,
    location,
    description,
    ownerId,
  });

  await invalidateCache(
    cacheKeys.companies(),
    cacheKeys.company(company.id),
  );

  return company;
};

const getAllCompanies = async () => {
  return companiesRepository.getAllCompanies();
};

const getCompanyById = async (id) => {
  return companiesRepository.getCompanyById(id);
};

const updateCompany = async (
  id,
  { name, location, description },
) => {
  const company = await companiesRepository.updateCompany(id, {
    name,
    location,
    description,
  });

  if (company) {
    await invalidateCache(
      cacheKeys.company(id),
      cacheKeys.companies(),
    );
  }

  return company;
};

const deleteCompany = async (id) => {
  const company = await companiesRepository.deleteCompany(id);

  if (company) {
    await invalidateCache(
      cacheKeys.company(id),
      cacheKeys.companies(),
    );
  }

  return company;
};

export {
  addCompany,
  getAllCompanies,
  getCompanyById,
  updateCompany,
  deleteCompany,
};