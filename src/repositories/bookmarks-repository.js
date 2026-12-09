import pool from '../config/database.js';

const addBookmark = async ({ userId, jobId }) => {
  const result = await pool.query(
    `INSERT INTO bookmarks (user_id, job_id)
     VALUES ($1, $2)
     RETURNING id`,
    [userId, jobId],
  );

  return result.rows[0];
};

const getAllBookmarksByUserId = async (userId) => {
  const result = await pool.query(
    `SELECT
       bookmarks.id,
       bookmarks.job_id,
       bookmarks.created_at,
       jobs.title,
       jobs.location_city,
       jobs.job_type,
       jobs.status
     FROM bookmarks
     INNER JOIN jobs ON jobs.id = bookmarks.job_id
     WHERE bookmarks.user_id = $1
     ORDER BY bookmarks.created_at DESC`,
    [userId],
  );

  return result.rows;
};

const getBookmarkById = async ({ userId, jobId, bookmarkId }) => {
  const result = await pool.query(
    `SELECT id, user_id, job_id, created_at
     FROM bookmarks
     WHERE user_id = $1
       AND job_id = $2
       AND id = $3`,
    [userId, jobId, bookmarkId],
  );

  return result.rows[0];
};

const deleteBookmark = async ({ userId, jobId }) => {
  const result = await pool.query(
    `DELETE FROM bookmarks
     WHERE user_id = $1 AND job_id = $2
     RETURNING id`,
    [userId, jobId],
  );

  return result.rows[0];
};

const getBookmarkByUserAndJob = async ({ userId, jobId }) => {
  const result = await pool.query(
    `SELECT id
     FROM bookmarks
     WHERE user_id = $1 AND job_id = $2`,
    [userId, jobId],
  );

  return result.rows[0];
};

export {
  addBookmark,
  getAllBookmarksByUserId,
  getBookmarkById,
  deleteBookmark,
  getBookmarkByUserAndJob,
};
