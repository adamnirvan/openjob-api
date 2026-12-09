import bcrypt from 'bcryptjs';
import * as usersRepository from '../repositories/users-repository.js';

const addUser = async ({ name, email, password, role }) => {
  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await usersRepository.addUser({
    name,
    email,
    password: hashedPassword,
    role,
  });

  return user;
};

const getUserById = async (id) => {
  const user = await usersRepository.getUserById(id);

  return user;
};

export { addUser, getUserById };
