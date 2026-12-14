import * as bookmarksRepository from '../repositories/bookmarks-repository.js';
import * as jobsRepository from '../repositories/jobs-repository.js';

import { invalidateCache } from '../utils/cache-invalidation.js';
import cacheKeys from '../config/cache-keys.js';

const createError = (message, statusCode) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

const invalidateUserBookmarkCache = async (userId) => {
  await invalidateCache(
    cacheKeys.bookmarks(userId),
    cacheKeys.profileBookmarks(userId),
  );
};

const addBookmark = async ({ userId, jobId }) => {
  const job = await jobsRepository.getJobById(jobId);

  if (!job) {
    throw createError('Job tidak ditemukan', 404);
  }

  const existingBookmark =
    await bookmarksRepository.getBookmarkByUserAndJob({
      userId,
      jobId,
    });

  if (existingBookmark) {
    throw createError('Job sudah ditambahkan ke bookmark', 409);
  }

  const bookmark = await bookmarksRepository.addBookmark({
    userId,
    jobId,
  });

  await invalidateUserBookmarkCache(userId);

  return bookmark;
};

const getAllBookmarksByUserId = async (userId) => {
  return bookmarksRepository.getAllBookmarksByUserId(userId);
};

const getBookmarkById = async ({
  userId,
  jobId,
  bookmarkId,
}) => {
  const bookmark = await bookmarksRepository.getBookmarkById({
    userId,
    jobId,
    bookmarkId,
  });

  if (!bookmark) {
    throw createError('Bookmark tidak ditemukan', 404);
  }

  return bookmark;
};

const deleteBookmark = async ({ userId, jobId }) => {
  const bookmark = await bookmarksRepository.deleteBookmark({
    userId,
    jobId,
  });

  if (!bookmark) {
    throw createError('Bookmark tidak ditemukan', 404);
  }

  await invalidateUserBookmarkCache(userId);
};

export {
  addBookmark,
  getAllBookmarksByUserId,
  getBookmarkById,
  deleteBookmark,
};