import express from 'express';
import multer from 'multer';
import fs from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';

import authentication from '../middlewares/authentication.js';
import * as controller from '../controllers/documents-controller.js';

const router = express.Router();

const uploadDir = path.resolve('uploads/documents');

fs.mkdirSync(uploadDir, { recursive: true });

const upload = multer({
  storage: multer.diskStorage({
    destination: (_req, _file, cb) => cb(null, uploadDir),
    filename: (_req, file, cb) => {
      cb(
        null,
        `${randomUUID()}${path.extname(file.originalname).toLowerCase()}`
      );
    },
  }),

  limits: {
    fileSize: 5 * 1024 * 1024,
    files: 1,
  },

  fileFilter: (_req, file, cb) => {
    if (
      file.mimetype !== 'application/pdf' ||
      path.extname(file.originalname).toLowerCase() !== '.pdf'
    ) {
      const error = new Error('File is required and must be a PDF');
      error.statusCode = 400;
      return cb(error);
    }

    cb(null, true);
  },
});

// POST: Authentication required
router.post(
  '/',
  authentication,
  (req, res, next) => {
    upload.single('document')(req, res, (err) => {
      if (err) {
        const statusCode = err.statusCode || 400;

        return res.status(statusCode).json({
          status: 'failed',
          message:
            err.code === 'LIMIT_FILE_SIZE'
              ? 'File size must not exceed 5 MB'
              : err.message,
        });
      }

      next();
    });
  },
  controller.uploadDocument
);

// GET: Public access
router.get('/', controller.getAllDocuments);

router.get('/:id', controller.getDocumentById);

// DELETE: Authentication required
router.delete(
  '/:id',
  authentication,
  controller.deleteDocument
);

export default router;
