import pool from '../config/database.js';

const addDocument = async ({
  userId,
  filename,
  originalName,
  mimeType,
  size,
}) => {
  const { rows } = await pool.query(
    `INSERT INTO documents (
      user_id,
      filename,
      original_name,
      mime_type,
      size
    )
    VALUES ($1, $2, $3, $4, $5)
    RETURNING id, filename, original_name, mime_type, size, created_at`,
    [userId, filename, originalName, mimeType, size]
  );

  return rows[0];
};

// Public: mengambil seluruh dokumen
const getAllDocuments = async () => {
  const { rows } = await pool.query(
    `SELECT
      id,
      filename,
      original_name,
      mime_type,
      size,
      created_at
    FROM documents
    ORDER BY created_at DESC`
  );

  return rows;
};

// Public: mengambil dokumen berdasarkan ID
const getDocumentById = async (id) => {
  const { rows } = await pool.query(
    `SELECT
      id,
      filename,
      original_name,
      mime_type,
      size,
      created_at
    FROM documents
    WHERE id = $1`,
    [id]
  );

  return rows[0];
};

// Protected: hanya pemilik dokumen yang dapat menghapus
const deleteDocument = async (id, userId) => {
  const { rows } = await pool.query(
    `DELETE FROM documents
    WHERE id = $1 AND user_id = $2
    RETURNING id, filename`,
    [id, userId]
  );

  return rows[0];
};

export {
  addDocument,
  getAllDocuments,
  getDocumentById,
  deleteDocument,
};
