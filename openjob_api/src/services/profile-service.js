import { getUserById } from '../repositories/users-repository.js';
import {
  getProfileApplicationsByUserId,
} from '../repositories/applications-repository.js';
import {
  getAllBookmarksByUserId,
} from '../repositories/bookmarks-repository.js';

const getProfile = async (userId) => {
  const user = await getUserById(userId);

  if (!user) return null;

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  };
};

const getProfileApplications = async (userId) => {
  return getProfileApplicationsByUserId(userId);
};

const getProfileBookmarks = async (userId) => {
  return getAllBookmarksByUserId(userId);
};

export {
  getProfile,
  getProfileApplications,
  getProfileBookmarks,
};
