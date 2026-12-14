import pool from '../config/database.js';

const APPLICATION_SELECT = `
  SELECT
    a.id,
    a.user_id,
    a.job_id,
    a.status,
    a.created_at,
    a.updated_at,
    u.name AS applicant_name,
    u.email AS applicant_email,
    j.title AS job_title,
    j.job_type,
    j.experience_level,
    c.name AS company_name,
    c.location AS company_location
  FROM applications a
  JOIN users u ON u.id = a.user_id
  JOIN jobs j ON j.id = a.job_id
  JOIN companies c ON c.id = j.company_id
`;

const addApplication = async ({ user_id, job_id, status }) => {
  const result = await pool.query(
    `INSERT INTO applications (user_id, job_id, status)
     VALUES ($1, $2, $3)
     RETURNING id, user_id, job_id, status, created_at, updated_at`,
    [user_id, job_id, status],
  );

  return result.rows[0];
};

const getAllApplications = async () => {
  const result = await pool.query(
    `${APPLICATION_SELECT}
     ORDER BY a.created_at DESC`,
  );

  return result.rows;
};

const getApplicationById = async (id) => {
  const result = await pool.query(
    `${APPLICATION_SELECT}
     WHERE a.id = $1`,
    [id],
  );

  return result.rows[0];
};

const getApplicationsByUserId = async (userId) => {
  const result = await pool.query(
    `${APPLICATION_SELECT}
     WHERE a.user_id = $1
     ORDER BY a.created_at DESC`,
    [userId],
  );

  return result.rows;
};

const getApplicationsByJobId = async (jobId) => {
  const result = await pool.query(
    `${APPLICATION_SELECT}
     WHERE a.job_id = $1
     ORDER BY a.created_at DESC`,
    [jobId],
  );

  return result.rows;
};

const updateApplicationStatus = async (id, status) => {
  const result = await pool.query(
    `UPDATE applications
     SET status = $1,
         updated_at = CURRENT_TIMESTAMP
     WHERE id = $2
     RETURNING id, user_id, job_id, status, created_at, updated_at`,
    [status, id],
  );

  return result.rows[0];
};

const deleteApplication = async (id) => {
  const result = await pool.query(
    `DELETE FROM applications
     WHERE id = $1
     RETURNING id, user_id, job_id`,
    [id],
  );

  return result.rows[0];
};


const getProfileApplicationsByUserId = async (userId) => {
  const result = await pool.query(
    `SELECT
       a.id,
       a.user_id,
       a.job_id,
       a.status,
       a.created_at,
       a.updated_at,
       u.name AS applicant_name,
       u.email AS applicant_email,
       j.title AS job_title,
       j.job_type,
       j.experience_level,
       j.location_type,
       j.location_city,
       c.name AS company_name,
       cat.name AS category_name
     FROM applications a
     JOIN users u ON u.id = a.user_id
     JOIN jobs j ON j.id = a.job_id
     JOIN companies c ON c.id = j.company_id
     JOIN categories cat ON cat.id = j.category_id
     WHERE a.user_id = $1
     ORDER BY a.created_at DESC`,
    [userId],
  );

  return result.rows;
};


export {
  addApplication,
  getAllApplications,
  getApplicationById,
  getApplicationsByUserId,
  getApplicationsByJobId,
  updateApplicationStatus,
  deleteApplication,
  getProfileApplicationsByUserId,
};
