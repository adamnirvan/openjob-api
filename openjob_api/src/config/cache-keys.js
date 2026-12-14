const cacheKeys = {
  companies: () => 'companies:list',
  company: (id) => `companies:${id}`,

  user: (id) => `users:${id}`,

  application: (id) => `applications:${id}`,
  applicationsByUser: (userId) => `applications:user:${userId}`,
  applicationsByJob: (jobId) => `applications:job:${jobId}`,

  bookmarks: (userId) => `bookmarks:${userId}`,

  profileApplications: (userId) =>
    `profile:applications:${userId}`,

  profileBookmarks: (userId) =>
    `profile:bookmarks:${userId}`,
};

export default cacheKeys;