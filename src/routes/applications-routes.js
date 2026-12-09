
import express from 'express';
import authentication from '../middlewares/authentication.js';
import validate from '../middlewares/validator.js';
import * as applicationsController from '../controllers/applications-controller.js';
import {
  addApplicationSchema,
  updateApplicationStatusSchema,
} from '../validators/applications-validator.js';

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
  applicationsController.getApplicationsByUserId,
);

router.get(
  '/job/:jobId',
  authentication,
  applicationsController.getApplicationsByJobId,
);

router.get(
  '/:id',
  authentication,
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

export default router;
