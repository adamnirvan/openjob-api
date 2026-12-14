import express from 'express';

import * as jobsController from '../controllers/jobs-controller.js';
import authentication from '../middlewares/authentication.js';
import validator from '../middlewares/validator.js';
import * as bookmarksController from '../controllers/bookmarks-controller.js';

import {
  addJobSchema,
  updateJobSchema,
} from '../validators/jobs-validator.js';

const router = express.Router();

// Public routes
router.get('/', jobsController.getAllJobs);
router.get('/company/:companyId', jobsController.getJobsByCompanyId);
router.get('/category/:categoryId', jobsController.getJobsByCategoryId);
router.get('/:id', jobsController.getJobById);

// Protected routes
router.post(
  '/',
  authentication,
  validator(addJobSchema),
  jobsController.addJob,
);

router.post(
  '/:jobId/bookmark',
  authentication,
  bookmarksController.addBookmark,
);

router.put(
  '/:id',
  authentication,
  validator(updateJobSchema),
  jobsController.updateJob,
);

router.get(
  '/:jobId/bookmark/:bookmarkId',
  authentication,
  bookmarksController.getBookmarkById,
);

router.delete(
  '/:id',
  authentication,
  jobsController.deleteJob,
);

router.delete(
  '/:jobId/bookmark',
  authentication,
  bookmarksController.deleteBookmark,
);

export default router;
