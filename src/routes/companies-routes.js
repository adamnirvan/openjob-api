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

const companiesRoutes = express.Router();

companiesRoutes.post(
  '/',
  authentication,
  validate(companyPayloadSchema),
  addCompanyHandler,
);

companiesRoutes.get('/', getAllCompaniesHandler);

companiesRoutes.get('/:id', getCompanyByIdHandler);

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