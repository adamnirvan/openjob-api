import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

import * as usersRepository from '../repositories/users-repository.js';
import * as authenticationsRepository from '../repositories/authentications-repository.js';

const generateAccessToken = (userId) => {
  return jwt.sign(
    { id: userId },
    process.env.ACCESS_TOKEN_KEY,
    {
      expiresIn: Number(process.env.ACCESS_TOKEN_AGE),
    },
  );
};

const generateRefreshToken = (userId) => {
  return jwt.sign(
    { id: userId },
    process.env.REFRESH_TOKEN_KEY,
    {
      expiresIn: Number(process.env.REFRESH_TOKEN_AGE),
    },
  );
};

const login = async ({ email, password }) => {
  const user = await usersRepository.getUserByEmail(email);

  if (!user) {
    const error = new Error('Kredensial yang Anda berikan salah');
    error.statusCode = 401;
    throw error;
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);

  if (!isPasswordValid) {
    const error = new Error('Kredensial yang Anda berikan salah');
    error.statusCode = 401;
    throw error;
  }

  const accessToken = generateAccessToken(user.id);
  const refreshToken = generateRefreshToken(user.id);

  await authenticationsRepository.addAuthentication(refreshToken);

  return {
    accessToken,
    refreshToken,
  };
};

const refreshAccessToken = async (refreshToken) => {
  const authentication =
    await authenticationsRepository.getAuthentication(refreshToken);

  if (!authentication) {
    const error = new Error('Refresh token tidak valid');
    error.statusCode = 400;
    throw error;
  }

  let payload;

  try {
    payload = jwt.verify(
      refreshToken,
      process.env.REFRESH_TOKEN_KEY,
    );
  } catch {
    const error = new Error('Refresh token tidak valid');
    error.statusCode = 400;
    throw error;
  }

  const accessToken = generateAccessToken(payload.id);

  return { accessToken };
};

const logout = async (refreshToken) => {
  const authentication =
    await authenticationsRepository.getAuthentication(refreshToken);

  if (!authentication) {
    const error = new Error('Refresh token tidak valid');
    error.statusCode = 400;
    throw error;
  }

  await authenticationsRepository.deleteAuthentication(refreshToken);
};

export {
  login,
  refreshAccessToken,
  logout,
};