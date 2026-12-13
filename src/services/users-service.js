import bcrypt from 'bcryptjs';
import * as usersRepository from '../repositories/users-repository.js';
import { redisClient } from '../config/redis.js';
import cacheKeys from '../config/cache-keys.js';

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

const updateUser = async (id, data) => {
  const updateData = { ...data };

  if (updateData.password !== undefined) {
    updateData.password = await bcrypt.hash(
      updateData.password,
      10,
    );
  }

  const user = await usersRepository.updateUser(id, updateData);

  if (!user) {
    return null;
  }

  await redisClient.del(cacheKeys.user(id));

  return user;
};

export { addUser, getUserById, updateUser };