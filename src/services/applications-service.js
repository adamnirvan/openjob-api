import * as applicationsRepository from '../repositories/applications-repository.js';
import * as usersRepository from '../repositories/users-repository.js';
import * as jobsRepository from '../repositories/jobs-repository.js';

import { invalidateCache } from '../utils/cache-invalidation.js';
import cacheKeys from '../config/cache-keys.js';
import { publishApplicationCreated } from './application-events.js';

const createError = (message, statusCode) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

const invalidateApplicationCaches = async (application) => {
  if (!application) return;

  await invalidateCache(
    cacheKeys.application(application.id),
    cacheKeys.applicationsByUser(application.user_id),
    cacheKeys.applicationsByJob(application.job_id),
    cacheKeys.profileApplications(application.user_id),
  );
};

const addApplication = async (payload) => {
  const user = await usersRepository.getUserById(payload.user_id);

  if (!user) {
    throw createError('User tidak ditemukan', 404);
  }

  const job = await jobsRepository.getJobById(payload.job_id);

  if (!job) {
    throw createError('Job tidak ditemukan', 404);
  }

  let application;
  try {
    application = await applicationsRepository.addApplication(payload);
  } catch (error) {
    if (error.code === '23505') {
      throw createError('User sudah melamar pekerjaan ini', 400);
    }
    throw error;
  }

  await invalidateApplicationCaches(application);
  // Publish only after a successful database insert: invalid/duplicate requests never enter the queue.
  try {
    await publishApplicationCreated(application.id);
  } catch (error) {
    console.error('[RabbitMQ] Failed to publish application event:', error.message);
  }

  return application;
};

const getAllApplications = async () => {
  return applicationsRepository.getAllApplications();
};

const getApplicationById = async (id) => {
  const application =
    await applicationsRepository.getApplicationById(id);

  if (!application) {
    throw createError('Application tidak ditemukan', 404);
  }

  return application;
};

const getApplicationsByUserId = async (userId) => {
  return applicationsRepository.getApplicationsByUserId(userId);
};

const getApplicationsByJobId = async (jobId) => {
  return applicationsRepository.getApplicationsByJobId(jobId);
};

const updateApplicationStatus = async (id, status) => {
  const application =
    await applicationsRepository.updateApplicationStatus(id, status);

  if (!application) {
    throw createError('Application tidak ditemukan', 404);
  }

  await invalidateApplicationCaches(application);

  return application;
};

const deleteApplication = async (id) => {
  const application =
    await applicationsRepository.deleteApplication(id);

  if (!application) {
    throw createError('Application tidak ditemukan', 404);
  }

  await invalidateApplicationCaches(application);
};

export {
  addApplication,
  getAllApplications,
  getApplicationById,
  getApplicationsByUserId,
  getApplicationsByJobId,
  updateApplicationStatus,
  deleteApplication,
};
