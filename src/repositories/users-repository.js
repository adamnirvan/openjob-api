import pool from '../config/database.js';

const addUser = async ({ name, email, password, role }) => {
  const query = {
    text: `
      INSERT INTO users (name, email, password, role)
      VALUES ($1, $2, $3, $4)
      RETURNING id, name, email, role, created_at, updated_at
    `,
    values: [name, email, password, role],
  };

  const result = await pool.query(query);
  return result.rows[0];
};

const getUserById = async (id) => {
  const query = {
    text: `
      SELECT id, name, email, role, created_at, updated_at
      FROM users
      WHERE id = $1
    `,
    values: [id],
  };

  const result = await pool.query(query);
  return result.rows[0];
};

const getUserByEmail = async (email) => {
  const query = {
    text: `
      SELECT id, name, email, password, role
      FROM users
      WHERE email = $1
    `,
    values: [email],
  };

  const result = await pool.query(query);
  return result.rows[0];
};

export { addUser, getUserById, getUserByEmail };
