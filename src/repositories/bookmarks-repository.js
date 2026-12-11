import pool from '../config/database.js';

const BOOKMARK_SELECT = `
  SELECT
    b.id,
    b.user_id,
    b.job_id,
    b.created_at,
    b.updated_at,
    j.company_id AS job_company_id,
    j.category_id AS job_category_id,
    j.title AS job_title,
    j.description AS job_description,
    j.job_type AS job_type,
    j.experience_level AS job_experience_level,
    j.location_type AS job_location_type,
    j.location_city AS job_location_city,
    j.salary_min AS job_salary_min,
    j.salary_max AS job_salary_max,
    j.is_salary_visible AS job_is_salary_visible,
    j.status AS job_status,
    j.id AS job_detail_id
  FROM bookmarks b
  JOIN jobs j ON j.id = b.job_id
`;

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
    `${BOOKMARK_SELECT}
     WHERE b.user_id = $1
     ORDER BY b.created_at DESC`,
    [userId],
  );

  return result.rows;
};

const getBookmarkById = async ({ userId, jobId, bookmarkId }) => {
  const result = await pool.query(
    `${BOOKMARK_SELECT}
     WHERE b.user_id = $1
       AND b.job_id = $2
       AND b.id = $3`,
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
