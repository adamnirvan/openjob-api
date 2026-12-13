
import pool from '../config/database.js';

const addCompany = async ({ name, location, description, ownerId }) => {
  const query = {
    text: `
      INSERT INTO companies (name, location, description, owner_id)
      VALUES ($1, $2, $3, $4)
      RETURNING id, name, location, description, created_at, updated_at
    `,
    values: [name, location, description ?? null, ownerId ?? null],
  };

  const result = await pool.query(query);
  return result.rows[0];
};

const getAllCompanies = async () => {
  const query = {
    text: `
      SELECT id, name, location, description, created_at, updated_at
      FROM companies
      ORDER BY created_at DESC
    `,
  };

  const result = await pool.query(query);
  return result.rows;
};

const getCompanyById = async (id) => {
  const query = {
    text: `
      SELECT id, name, location, description, created_at, updated_at
      FROM companies
      WHERE id = $1
    `,
    values: [id],
  };

  const result = await pool.query(query);
  return result.rows[0];
};

const updateCompany = async (id, { name, location, description }) => {
  const query = {
    text: `
      UPDATE companies
      SET name = $1,
          location = $2,
          description = $3,
          updated_at = CURRENT_TIMESTAMP
      WHERE id = $4
      RETURNING id
    `,
    values: [name, location, description ?? null, id],
  };

  const result = await pool.query(query);
  return result.rows[0];
};

const deleteCompany = async (id) => {
  const query = {
    text: `
      DELETE FROM companies
      WHERE id = $1
      RETURNING id
    `,
    values: [id],
  };

  const result = await pool.query(query);
  return result.rows[0];
};

export {
  addCompany,
  getAllCompanies,
  getCompanyById,
  updateCompany,
  deleteCompany,
};
