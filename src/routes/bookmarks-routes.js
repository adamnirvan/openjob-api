import express from 'express';
import authentication from '../middlewares/authentication.js';
import * as bookmarksController from '../controllers/bookmarks-controller.js';

const router = express.Router();

router.get('/', authentication, bookmarksController.getAllBookmarks);

export default router;
