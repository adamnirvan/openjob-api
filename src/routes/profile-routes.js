import express from 'express';

import authentication from '../middlewares/authentication.js';

import {
  getProfileHandler,
  getProfileApplicationsHandler,
  getProfileBookmarksHandler,
} from '../controllers/profile-controller.js';

import { cacheResponse } from '../middlewares/cache.js';
import cacheKeys from '../config/cache-keys.js';

const router = express.Router();

router.get(
  '/',
  authentication,
  getProfileHandler,
);

router.get(
  '/applications',
  authentication,
  cacheResponse((request) =>
    cacheKeys.profileApplications(request.auth.id),
  ),
  getProfileApplicationsHandler,
);

router.get(
  '/bookmarks',
  authentication,
  cacheResponse((request) =>
    cacheKeys.profileBookmarks(request.auth.id),
  ),
  getProfileBookmarksHandler,
);

export default router;