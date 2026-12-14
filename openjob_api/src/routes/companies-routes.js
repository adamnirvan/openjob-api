import express from 'express';

import {
  addCompanyHandler,
  getAllCompaniesHandler,
  getCompanyByIdHandler,
  updateCompanyHandler,
  deleteCompanyHandler,
} from '../controllers/companies-controller.js';

import validate from '../middlewares/validator.js';
import authentication from '../middlewares/authentication.js';

import { companyPayloadSchema } from '../validators/companies-validator.js';

import { cacheResponse } from '../middlewares/cache.js';
import cacheKeys from '../config/cache-keys.js';

const companiesRoutes = express.Router();

companiesRoutes.post(
  '/',
  authentication,
  validate(companyPayloadSchema),
  addCompanyHandler,
);

companiesRoutes.get(
  '/',
  cacheResponse(() => cacheKeys.companies()),
  getAllCompaniesHandler,
);

companiesRoutes.get(
  '/:id',
  cacheResponse((request) =>
    cacheKeys.company(request.params.id),
  ),
  getCompanyByIdHandler,
);

companiesRoutes.put(
  '/:id',
  authentication,
  validate(companyPayloadSchema),
  updateCompanyHandler,
);

companiesRoutes.delete(
  '/:id',
  authentication,
  deleteCompanyHandler,
);

export default companiesRoutes;