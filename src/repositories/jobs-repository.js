import pool from '../config/database.js';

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

  const query = {
    text: `
      INSERT INTO jobs (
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
      VALUES (
        $1, $2, $3, $4, $5, $6,
        $7, $8, $9, $10, $11, $12
      )
      RETURNING id
    `,
    values: [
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
  };

  const result = await pool.query(query);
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

  const query = {
    text: `
      SELECT
        j.*,
        c.name AS company_name,
        c.location AS company_location,
        cat.name AS category_name
      FROM jobs j
      JOIN companies c ON c.id = j.company_id
      JOIN categories cat ON cat.id = j.category_id
      ${whereClause}
      ORDER BY j.created_at DESC
    `,
    values,
  };

  const result = await pool.query(query);
  return result.rows;
};

const getJobById = async (id) => {
  const query = {
    text: `
      SELECT
        j.*,
        c.name AS company_name,
        c.location AS company_location,
        cat.name AS category_name
      FROM jobs j
      JOIN companies c ON c.id = j.company_id
      JOIN categories cat ON cat.id = j.category_id
      WHERE j.id = $1
    `,
    values: [id],
  };

  const result = await pool.query(query);
  return result.rows[0];
};

const getJobsByCompanyId = async (companyId) => {
  const query = {
    text: `
      SELECT
        j.*,
        c.name AS company_name,
        c.location AS company_location,
        cat.name AS category_name
      FROM jobs j
      JOIN companies c ON c.id = j.company_id
      JOIN categories cat ON cat.id = j.category_id
      WHERE j.company_id = $1
      ORDER BY j.created_at DESC
    `,
    values: [companyId],
  };

  const result = await pool.query(query);
  return result.rows;
};

const getJobsByCategoryId = async (categoryId) => {
  const query = {
    text: `
      SELECT
        j.*,
        c.name AS company_name,
        c.location AS company_location,
        cat.name AS category_name
      FROM jobs j
      JOIN companies c ON c.id = j.company_id
      JOIN categories cat ON cat.id = j.category_id
      WHERE j.category_id = $1
      ORDER BY j.created_at DESC
    `,
    values: [categoryId],
  };

  const result = await pool.query(query);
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

  const query = {
    text: `
      UPDATE jobs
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
      RETURNING id
    `,
    values: [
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
  };

  const result = await pool.query(query);
  return result.rows[0];
};

const deleteJob = async (id) => {
  const query = {
    text: 'DELETE FROM jobs WHERE id = $1 RETURNING id',
    values: [id],
  };

  const result = await pool.query(query);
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
