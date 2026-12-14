import pool from '../config/database.js';

const addAuthentication = async (token) => {
  const query = {
    text: `
      INSERT INTO authentications (token)
      VALUES ($1)
      RETURNING id
    `,
    values: [token],
  };

  const result = await pool.query(query);
  return result.rows[0];
};

const getAuthentication = async (token) => {
  const query = {
    text: `
      SELECT id, token
      FROM authentications
      WHERE token = $1
    `,
    values: [token],
  };

  const result = await pool.query(query);
  return result.rows[0];
};

const deleteAuthentication = async (token) => {
  const query = {
    text: `
      DELETE FROM authentications
      WHERE token = $1
      RETURNING id
    `,
    values: [token],
  };

  const result = await pool.query(query);
  return result.rows[0];
};

export {
  addAuthentication,
  getAuthentication,
  deleteAuthentication,
};