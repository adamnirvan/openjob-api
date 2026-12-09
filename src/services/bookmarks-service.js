import * as bookmarksRepository from '../repositories/bookmarks-repository.js';
import * as jobsRepository from '../repositories/jobs-repository.js';

const createError = (message, statusCode) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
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

  return bookmarksRepository.addBookmark({ userId, jobId });
};

const getAllBookmarksByUserId = async (userId) => {
  return bookmarksRepository.getAllBookmarksByUserId(userId);
};

const getBookmarkById = async ({ userId, jobId, bookmarkId }) => {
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
};

export {
  addBookmark,
  getAllBookmarksByUserId,
  getBookmarkById,
  deleteBookmark,
};
