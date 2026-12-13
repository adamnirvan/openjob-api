import express from 'express';

import authentication from '../middlewares/authentication.js';
import * as bookmarksController from '../controllers/bookmarks-controller.js';

import { cacheResponse } from '../middlewares/cache.js';
import cacheKeys from '../config/cache-keys.js';

const router = express.Router();

router.get(
  '/',
  authentication,
  cacheResponse((request) =>
    cacheKeys.bookmarks(request.auth.id),
  ),
  bookmarksController.getAllBookmarks,
);

export default router;
