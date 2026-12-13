import express from 'express';

import {
  addCategoryHandler,
  getAllCategoriesHandler,
  getCategoryByIdHandler,
  updateCategoryHandler,
  deleteCategoryHandler,
} from '../controllers/categories-controller.js';

import authentication from '../middlewares/authentication.js';
import validate from '../middlewares/validator.js';

import { categoryPayloadSchema } from '../validators/categories-validator.js';

const categoriesRoutes = express.Router();

categoriesRoutes.post(
  '/',
  authentication,
  validate(categoryPayloadSchema),
  addCategoryHandler,
);

categoriesRoutes.get('/', getAllCategoriesHandler);

categoriesRoutes.get('/:id', getCategoryByIdHandler);

categoriesRoutes.put(
  '/:id',
  authentication,
  validate(categoryPayloadSchema),
  updateCategoryHandler,
);

categoriesRoutes.delete(
  '/:id',
  authentication,
  deleteCategoryHandler,
);

export default categoriesRoutes;