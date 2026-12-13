import fs from 'node:fs/promises';
import path from 'node:path';
import { validate as isValidUUID } from 'uuid';

import * as repo from '../repositories/documents-repository.js';

const uploadDocument = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        status: 'failed',
        message: 'File is required',
      });
    }

    const doc = await repo.addDocument({
      userId: req.auth.id,
      filename: req.file.filename,
      originalName: req.file.originalname,
      mimeType: req.file.mimetype,
      size: req.file.size,
    });

    return res.status(201).json({
      status: 'success',
      message: 'Document berhasil diunggah',
      data: {
        documentId: doc.id,
        filename: doc.filename,
        originalName: doc.original_name,
        size: doc.size,
      },
    });
  } catch (error) {
    if (req.file) {
      await fs.unlink(req.file.path).catch(() => {});
    }
    next(error);
  }
};

const getAllDocuments = async (_req, res, next) => {
  try {
    const documents = await repo.getAllDocuments();

    return res.status(200).json({
      status: 'success',
      message: 'Documents berhasil didapatkan',
      data: { documents },
    });
  } catch (error) {
    next(error);
  }
};

const getDocumentById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!isValidUUID(id)) {
      return res.status(404).json({
        status: 'failed',
        message: 'Document tidak ditemukan',
      });
    }

    const doc = await repo.getDocumentById(id);

    if (!doc) {
      return res.status(404).json({
        status: 'failed',
        message: 'Document tidak ditemukan',
      });
    }

    const filePath = path.resolve('uploads/documents', doc.filename);

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader(
      'Content-Disposition',
      `inline; filename="${path.basename(doc.original_name)}"`
    );

    return res.sendFile(filePath);
  } catch (error) {
    next(error);
  }
};

const deleteDocument = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!isValidUUID(id)) {
      return res.status(404).json({
        status: 'failed',
        message: 'Document tidak ditemukan',
      });
    }

    const doc = await repo.deleteDocument(id, req.auth.id);

    if (!doc) {
      return res.status(404).json({
        status: 'failed',
        message: 'Document tidak ditemukan',
      });
    }

    await fs
      .unlink(path.resolve('uploads/documents', doc.filename))
      .catch(() => {});

    return res.status(200).json({
      status: 'success',
      message: 'Document berhasil dihapus',
    });
  } catch (error) {
    next(error);
  }
};

export {
  uploadDocument,
  getAllDocuments,
  getDocumentById,
  deleteDocument,
};
