import express from 'express';
import {
  addUserHandler,
  getUserByIdHandler,
} from '../controllers/users-controller.js';
import validate from '../middlewares/validator.js';
import { addUserSchema } from '../validators/users-validator.js';

const usersRoutes = express.Router();

usersRoutes.post('/', validate(addUserSchema), addUserHandler);
usersRoutes.get('/:id', getUserByIdHandler);

export default usersRoutes;
