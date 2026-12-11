import express from 'express';

import {
  addUserHandler,
  getUserByIdHandler,
} from '../controllers/users-controller.js';

import validate from '../middlewares/validator.js';
import { addUserSchema } from '../validators/users-validator.js';

import { cacheResponse } from '../middlewares/cache.js';
import cacheKeys from '../config/cache-keys.js';

const usersRoutes = express.Router();

usersRoutes.post(
  '/',
  validate(addUserSchema),
  addUserHandler,
);

usersRoutes.get(
  '/:id',
  cacheResponse((request) =>
    cacheKeys.user(request.params.id),
  ),
  getUserByIdHandler,
);

export default usersRoutes;