
import {
  getProfile,
  getProfileApplications,
  getProfileBookmarks,
} from '../services/profile-service.js';

const getProfileHandler = async (request, response, next) => {
  try {
    const profile = await getProfile(request.auth.id);

    if (!profile) {
      return response.status(404).json({
        status: 'failed',
        message: 'Profile not found',
      });
    }

    return response.status(200).json({
      status: 'success',
      data: profile,
    });
  } catch (error) {
    return next(error);
  }
};

const getProfileApplicationsHandler = async (request, response, next) => {
  try {
    const applications = await getProfileApplications(request.auth.id);

    return response.status(200).json({
      status: 'success',
      data: {
        applications,
      },
    });
  } catch (error) {
    return next(error);
  }
};

const getProfileBookmarksHandler = async (request, response, next) => {
  try {
    const bookmarks = await getProfileBookmarks(request.auth.id);

    return response.status(200).json({
      status: 'success',
      data: {
        bookmarks,
      },
    });
  } catch (error) {
    return next(error);
  }
};

export {
  getProfileHandler,
  getProfileApplicationsHandler,
  getProfileBookmarksHandler,
};
