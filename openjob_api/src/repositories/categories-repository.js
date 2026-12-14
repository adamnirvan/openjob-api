import pool from '../config/database.js';

const addCategory = async ({ name }) => {
  const query = {
    text: `
      INSERT INTO categories (name)
      VALUES ($1)
      RETURNING id, name, created_at, updated_at
    `,
    values: [name],
  };

  const result = await pool.query(query);
  return result.rows[0];
};

const getAllCategories = async () => {
  const query = {
    text: `
      SELECT id, name, created_at, updated_at
      FROM categories
      ORDER BY created_at DESC
    `,
  };

  const result = await pool.query(query);
  return result.rows;
};

const getCategoryById = async (id) => {
  const query = {
    text: `
      SELECT id, name, created_at, updated_at
      FROM categories
      WHERE id = $1
    `,
    values: [id],
  };

  const result = await pool.query(query);
  return result.rows[0];
};

const updateCategory = async (id, { name }) => {
  const query = {
    text: `
      UPDATE categories
      SET name = $1,
          updated_at = CURRENT_TIMESTAMP
      WHERE id = $2
      RETURNING id
    `,
    values: [name, id],
  };

  const result = await pool.query(query);
  return result.rows[0];
};

const deleteCategory = async (id) => {
  const query = {
    text: `
      DELETE FROM categories
      WHERE id = $1
      RETURNING id
    `,
    values: [id],
  };

  const result = await pool.query(query);
  return result.rows[0];
};

export {
  addCategory,
  getAllCategories,
  getCategoryById,
  updateCategory,
  deleteCategory,
};