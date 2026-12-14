import * as authenticationsService from '../services/authentications-service.js';

const loginHandler = async (request, response) => {
  const { email, password } = request.body;

  const tokens = await authenticationsService.login({
    email,
    password,
  });

  return response.status(200).json({
    status: 'success',
    message: 'Authentication berhasil ditambahkan',
    data: tokens,
  });
};

const refreshAccessTokenHandler = async (request, response) => {
  const { refreshToken } = request.body;

  const data = await authenticationsService.refreshAccessToken(
    refreshToken,
  );

  return response.status(200).json({
    status: 'success',
    message: 'Access token berhasil diperbarui',
    data,
  });
};

const logoutHandler = async (request, response) => {
  const { refreshToken } = request.body;

  await authenticationsService.logout(refreshToken);

  return response.status(200).json({
    status: 'success',
    message: 'Refresh token berhasil dihapus',
  });
};

export {
  loginHandler,
  refreshAccessTokenHandler,
  logoutHandler,
};