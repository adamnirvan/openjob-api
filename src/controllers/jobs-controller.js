import { validate as isValidUUID } from 'uuid';
import * as jobsService from '../services/jobs-service.js';

const addJob = async (request, response, next) => {
  try {
    const job = await jobsService.addJob(request.body);

    return response.status(201).json({
      status: 'success',
      message: 'Job berhasil ditambahkan',
      data: {
        id: job.id,
      },
    });
  } catch (error) {
    return next(error);
  }
};

const getAllJobs = async (request, response, next) => {
  try {
    const jobs = await jobsService.getAllJobs({
      title: request.query.title,
      companyName: request.query['company-name'],
    });

    return response.status(200).json({
      status: 'success',
      message: 'Jobs berhasil didapatkan',
      data: {
        jobs,
      },
    });
  } catch (error) {
    return next(error);
  }
};

const getJobById = async (request, response, next) => {
  try {
    const { id } = request.params;

    if (!isValidUUID(id)) {
      return response.status(404).json({
        status: 'failed',
        message: 'Job tidak ditemukan',
      });
    }

    const job = await jobsService.getJobById(id);

    return response.status(200).json({
      status: 'success',
      message: 'Job berhasil didapatkan',
      data: job,
    });
  } catch (error) {
    return next(error);
  }
};

const getJobsByCompanyId = async (request, response, next) => {
  try {
    const { companyId } = request.params;

    const jobs = isValidUUID(companyId)
      ? await jobsService.getJobsByCompanyId(companyId)
      : [];

    return response.status(200).json({
      status: 'success',
      message: 'Jobs berhasil didapatkan',
      data: {
        jobs,
      },
    });
  } catch (error) {
    return next(error);
  }
};

const getJobsByCategoryId = async (request, response, next) => {
  try {
    const { categoryId } = request.params;

    const jobs = isValidUUID(categoryId)
      ? await jobsService.getJobsByCategoryId(categoryId)
      : [];

    return response.status(200).json({
      status: 'success',
      message: 'Jobs berhasil didapatkan',
      data: {
        jobs,
      },
    });
  } catch (error) {
    return next(error);
  }
};

const updateJob = async (request, response, next) => {
  try {
    const { id } = request.params;

    if (!isValidUUID(id)) {
      return response.status(404).json({
        status: 'failed',
        message: 'Job tidak ditemukan',
      });
    }

    await jobsService.updateJob(id, request.body);

    return response.status(200).json({
      status: 'success',
      message: 'Job berhasil diperbarui',
    });
  } catch (error) {
    return next(error);
  }
};

const deleteJob = async (request, response, next) => {
  try {
    const { id } = request.params;

    if (!isValidUUID(id)) {
      return response.status(404).json({
        status: 'failed',
        message: 'Job tidak ditemukan',
      });
    }

    await jobsService.deleteJob(id);

    return response.status(200).json({
      status: 'success',
      message: 'Job berhasil dihapus',
    });
  } catch (error) {
    return next(error);
  }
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
