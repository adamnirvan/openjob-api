import { validate as isValidUUID } from 'uuid';
import * as bookmarksService from '../services/bookmarks-service.js';

const addBookmark = async (request, response, next) => {
  try {
    const { jobId } = request.params;

    if (!isValidUUID(jobId)) {
      return response.status(404).json({
        status: 'failed',
        message: 'Job tidak ditemukan',
      });
    }

    const bookmark = await bookmarksService.addBookmark({
      userId: request.auth.id,
      jobId,
    });

    return response.status(201).json({
      status: 'success',
      message: 'Bookmark berhasil ditambahkan',
      data: {
        id: bookmark.id,
      },
    });
  } catch (error) {
    return next(error);
  }
};

const getAllBookmarks = async (request, response, next) => {
  try {
    const bookmarks = await bookmarksService.getAllBookmarksByUserId(
      request.auth.id,
    );

    return response.status(200).json({
      status: 'success',
      message: 'Bookmarks berhasil didapatkan',
      data: {
        bookmarks,
      },
    });
  } catch (error) {
    return next(error);
  }
};

const getBookmarkById = async (request, response, next) => {
  try {
    const { jobId, bookmarkId } = request.params;

    if (!isValidUUID(jobId) || !isValidUUID(bookmarkId)) {
      return response.status(404).json({
        status: 'failed',
        message: 'Bookmark tidak ditemukan',
      });
    }

    const bookmark = await bookmarksService.getBookmarkById({
      userId: request.auth.id,
      jobId,
      bookmarkId,
    });

    return response.status(200).json({
      status: 'success',
      message: 'Bookmark berhasil didapatkan',
      data: bookmark,
    });
  } catch (error) {
    return next(error);
  }
};

const deleteBookmark = async (request, response, next) => {
  try {
    const { jobId } = request.params;

    if (!isValidUUID(jobId)) {
      return response.status(404).json({
        status: 'failed',
        message: 'Bookmark tidak ditemukan',
      });
    }

    await bookmarksService.deleteBookmark({
      userId: request.auth.id,
      jobId,
    });

    return response.status(200).json({
      status: 'success',
      message: 'Bookmark berhasil dihapus',
    });
  } catch (error) {
    return next(error);
  }
};

export {
  addBookmark,
  getAllBookmarks,
  getBookmarkById,
  deleteBookmark,
};
