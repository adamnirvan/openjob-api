import express from 'express';

import {
  loginHandler,
  refreshAccessTokenHandler,
  logoutHandler,
} from '../controllers/authentications-controller.js';

import authentication from '../middlewares/authentication.js';
import validate from '../middlewares/validator.js';

import {
  loginSchema,
  refreshTokenSchema,
  logoutSchema,
} from '../validators/authentications-validator.js';

const authenticationsRoutes = express.Router();

authenticationsRoutes.post(
  '/',
  validate(loginSchema),
  loginHandler,
);

authenticationsRoutes.put(
  '/',
  validate(refreshTokenSchema),
  refreshAccessTokenHandler,
);

authenticationsRoutes.delete(
  '/',
  authentication,
  validate(logoutSchema),
  logoutHandler,
);

export default authenticationsRoutes;