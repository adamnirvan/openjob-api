import * as companiesService from '../services/companies-service.js';

const isValidUUID = (id) => {
  const uuidRegex =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

  return uuidRegex.test(id);
};

const addCompanyHandler = async (request, response) => {
  const { name, location, description } = request.body;

  const company = await companiesService.addCompany({
    name,
    location,
    description,
    ownerId: request.auth.id,
  });

  return response.status(201).json({
    status: 'success',
    message: 'Company berhasil ditambahkan',
    data: {
      id: company.id,
    },
  });
};

const getAllCompaniesHandler = async (request, response) => {
  const companies = await companiesService.getAllCompanies();

  return response.status(200).json({
    status: 'success',
    message: 'Companies berhasil didapatkan',
    data: {
      companies,
    },
  });
};

const getCompanyByIdHandler = async (request, response) => {
  const { id } = request.params;

  if (!isValidUUID(id)) {
    return response.status(404).json({
      status: 'failed',
      message: 'Company tidak ditemukan',
    });
  }

  const company = await companiesService.getCompanyById(id);

  if (!company) {
    return response.status(404).json({
      status: 'failed',
      message: 'Company tidak ditemukan',
    });
  }

  return response.status(200).json({
    status: 'success',
    message: 'Company berhasil didapatkan',
    data: company,
  });
};

const updateCompanyHandler = async (request, response) => {
  const { id } = request.params;
  const { name, location, description } = request.body;

  if (!isValidUUID(id)) {
    return response.status(404).json({
      status: 'failed',
      message: 'Company tidak ditemukan',
    });
  }

  const company = await companiesService.updateCompany(id, {
    name,
    location,
    description,
  });

  if (!company) {
    return response.status(404).json({
      status: 'failed',
      message: 'Company tidak ditemukan',
    });
  }

  return response.status(200).json({
    status: 'success',
    message: 'Company berhasil diperbarui',
  });
};

const deleteCompanyHandler = async (request, response) => {
  const { id } = request.params;

  if (!isValidUUID(id)) {
    return response.status(404).json({
      status: 'failed',
      message: 'Company tidak ditemukan',
    });
  }

  const company = await companiesService.deleteCompany(id);

  if (!company) {
    return response.status(404).json({
      status: 'failed',
      message: 'Company tidak ditemukan',
    });
  }

  return response.status(200).json({
    status: 'success',
    message: 'Company berhasil dihapus',
  });
};

export {
  addCompanyHandler,
  getAllCompaniesHandler,
  getCompanyByIdHandler,
  updateCompanyHandler,
  deleteCompanyHandler,
};
