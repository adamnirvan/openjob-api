import express from 'express';

import authentication from '../middlewares/authentication.js';
import validate from '../middlewares/validator.js';

import * as applicationsController from '../controllers/applications-controller.js';

import {
  addApplicationSchema,
  updateApplicationStatusSchema,
} from '../validators/applications-validator.js';

import { cacheResponse } from '../middlewares/cache.js';
import cacheKeys from '../config/cache-keys.js';

const router = express.Router();

router.post(
  '/',
  authentication,
  validate(addApplicationSchema),
  applicationsController.addApplication,
);

router.get(
  '/',
  authentication,
  applicationsController.getAllApplications,
);

router.get(
  '/user/:userId',
  authentication,
  cacheResponse((request) =>
    cacheKeys.applicationsByUser(request.params.userId),
  ),
  applicationsController.getApplicationsByUserId,
);

router.get(
  '/job/:jobId',
  authentication,
  cacheResponse((request) =>
    cacheKeys.applicationsByJob(request.params.jobId),
  ),
  applicationsController.getApplicationsByJobId,
);

router.get(
  '/:id',
  authentication,
  cacheResponse((request) =>
    cacheKeys.application(request.params.id),
  ),
  applicationsController.getApplicationById,
);

router.put(
  '/:id',
  authentication,
  validate(updateApplicationStatusSchema),
  applicationsController.updateApplicationStatus,
);

router.delete(
  '/:id',
  authentication,
  applicationsController.deleteApplication,
);

export {
  addApplication,
  getAllApplications,
  getApplicationById,
  getApplicationsByUserId,
  getApplicationsByJobId,
  getProfileApplicationsByUserId,
  updateApplicationStatus,
  deleteApplication,
};
