
import express from 'express';
import authentication from '../middlewares/authentication.js';
import {
  getProfileHandler,
  getProfileApplicationsHandler,
  getProfileBookmarksHandler,
} from '../controllers/profile-controller.js';

const router = express.Router();

router.get('/', authentication, getProfileHandler);
router.get('/applications', authentication, getProfileApplicationsHandler);
router.get('/bookmarks', authentication, getProfileBookmarksHandler);

export default router;
