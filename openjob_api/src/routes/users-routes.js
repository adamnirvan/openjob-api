import express from 'express';
import authentication from '../middlewares/authentication.js';

import {
  addUserHandler,
  getUserByIdHandler,
  updateUserHandler,
} from '../controllers/users-controller.js';

import validate from '../middlewares/validator.js';
import { addUserSchema, updateUserSchema, } from '../validators/users-validator.js';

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

usersRoutes.patch(
  '/:id',
  authentication,
  validate(updateUserSchema),
  updateUserHandler,
);

export default usersRoutes;