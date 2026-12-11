import pool from '../config/database.js';

const JOB_SELECT = `
  SELECT
    j.id,
    j.company_id,
    j.category_id,
    j.title,
    j.description,
    j.job_type,
    j.experience_level,
    j.location_type,
    j.location_city,
    j.salary_min,
    j.salary_max,
    j.is_salary_visible,
    j.status
  FROM jobs j
`;

const addJob = async (payload) => {
  const {
    company_id,
    category_id,
    title,
    description,
    job_type,
    experience_level,
    location_type,
    location_city,
    salary_min,
    salary_max,
    is_salary_visible,
    status,
  } = payload;

  const result = await pool.query(
    `INSERT INTO jobs (
      company_id,
      category_id,
      title,
      description,
      job_type,
      experience_level,
      location_type,
      location_city,
      salary_min,
      salary_max,
      is_salary_visible,
      status
    )
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
    RETURNING id`,
    [
      company_id,
      category_id,
      title,
      description,
      job_type,
      experience_level,
      location_type,
      location_city,
      salary_min,
      salary_max,
      is_salary_visible,
      status,
    ],
  );

  return result.rows[0];
};

const getAllJobs = async ({ title, companyName } = {}) => {
  const conditions = [];
  const values = [];

  if (title) {
    values.push(`%${title}%`);
    conditions.push(`j.title ILIKE $${values.length}`);
  }

  if (companyName) {
    values.push(`%${companyName}%`);
    conditions.push(`c.name ILIKE $${values.length}`);
  }

  const whereClause = conditions.length
    ? `WHERE ${conditions.join(' AND ')}`
    : '';

  const result = await pool.query(
    `
      SELECT
        j.id,
        j.company_id,
        j.category_id,
        j.title,
        j.description,
        j.job_type,
        j.experience_level,
        j.location_type,
        j.location_city,
        j.salary_min,
        j.salary_max,
        j.is_salary_visible,
        j.status
      FROM jobs j
      JOIN companies c ON c.id = j.company_id
      JOIN categories cat ON cat.id = j.category_id
      ${whereClause}
      ORDER BY j.created_at DESC
    `,
    values,
  );

  return result.rows;
};

const getJobById = async (id) => {
  const result = await pool.query(
    `${JOB_SELECT}
     JOIN companies c ON c.id = j.company_id
     JOIN categories cat ON cat.id = j.category_id
     WHERE j.id = $1`,
    [id],
  );

  return result.rows[0];
};

const getJobsByCompanyId = async (companyId) => {
  const result = await pool.query(
    `${JOB_SELECT}
     JOIN companies c ON c.id = j.company_id
     JOIN categories cat ON cat.id = j.category_id
     WHERE j.company_id = $1
     ORDER BY j.created_at DESC`,
    [companyId],
  );

  return result.rows;
};

const getJobsByCategoryId = async (categoryId) => {
  const result = await pool.query(
    `${JOB_SELECT}
     JOIN companies c ON c.id = j.company_id
     JOIN categories cat ON cat.id = j.category_id
     WHERE j.category_id = $1
     ORDER BY j.created_at DESC`,
    [categoryId],
  );

  return result.rows;
};

const updateJob = async (id, payload) => {
  const {
    company_id,
    category_id,
    title,
    description,
    job_type,
    experience_level,
    location_type,
    location_city,
    salary_min,
    salary_max,
    is_salary_visible,
    status,
  } = payload;

  const result = await pool.query(
    `UPDATE jobs
     SET
       company_id = $1,
       category_id = $2,
       title = $3,
       description = $4,
       job_type = $5,
       experience_level = $6,
       location_type = $7,
       location_city = $8,
       salary_min = $9,
       salary_max = $10,
       is_salary_visible = $11,
       status = $12,
       updated_at = CURRENT_TIMESTAMP
     WHERE id = $13
     RETURNING id`,
    [
      company_id,
      category_id,
      title,
      description,
      job_type,
      experience_level,
      location_type,
      location_city,
      salary_min,
      salary_max,
      is_salary_visible,
      status,
      id,
    ],
  );

  return result.rows[0];
};

const deleteJob = async (id) => {
  const result = await pool.query(
    `DELETE FROM jobs
     WHERE id = $1
     RETURNING id`,
    [id],
  );

  return result.rows[0];
};

export {
  addJob,
  getAllJobs,
  getJobById,
  getJobsByCompanyId,
  getJobsByCategoryId,
  updateJob,
  deleteJob,
};
