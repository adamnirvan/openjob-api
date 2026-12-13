import * as jobsRepository from '../repositories/jobs-repository.js';

const addJob = async (payload) => {
  return jobsRepository.addJob(payload);
};

const getAllJobs = async (filters) => {
  return jobsRepository.getAllJobs(filters);
};

const getJobById = async (id) => {
  const job = await jobsRepository.getJobById(id);

  if (!job) {
    const error = new Error('Job tidak ditemukan');
    error.statusCode = 404;
    throw error;
  }

  return job;
};

const getJobsByCompanyId = async (companyId) => {
  return jobsRepository.getJobsByCompanyId(companyId);
};

const getJobsByCategoryId = async (categoryId) => {
  return jobsRepository.getJobsByCategoryId(categoryId);
};

const updateJob = async (id, payload) => {
  const job = await jobsRepository.updateJob(id, payload);

  if (!job) {
    const error = new Error('Job tidak ditemukan');
    error.statusCode = 404;
    throw error;
  }

  return job;
};

const deleteJob = async (id) => {
  const job = await jobsRepository.deleteJob(id);

  if (!job) {
    const error = new Error('Job tidak ditemukan');
    error.statusCode = 404;
    throw error;
  }

  return job;
};

export {
  addJob,
  getAllJobs,
  getJobById,
  getJobsByCompanyId,
  getJobsByCategoryId,
  updateJob,
  deleteJob,
};
