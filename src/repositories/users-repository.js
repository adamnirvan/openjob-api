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


const updateUser = async (id, { name, email, password }) => {
  const fields = [];
  const values = [];
  let index = 1;

  if (name !== undefined) {
    fields.push(`name = $${index++}`);
    values.push(name);
  }

  if (email !== undefined) {
    fields.push(`email = $${index++}`);
    values.push(email);
  }

  if (password !== undefined) {
    fields.push(`password = $${index++}`);
    values.push(password);
  }

  if (fields.length === 0) {
    return getUserById(id);
  }

  fields.push('updated_at = CURRENT_TIMESTAMP');
  values.push(id);

  const query = {
    text: `
      UPDATE users
      SET ${fields.join(', ')}
      WHERE id = $${index}
      RETURNING id, name, email, role, created_at, updated_at
    `,
    values,
  };

  const result = await pool.query(query);
  return result.rows[0];
};


export { addUser, getUserById, getUserByEmail, updateUser };
