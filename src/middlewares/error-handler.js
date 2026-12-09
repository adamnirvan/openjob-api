const errorHandler = (error, request, response, next) => {
  console.error(error);

  // PostgreSQL: unique constraint violation
  if (error.code === '23505') {
    return response.status(409).json({
      status: 'failed',
      message: 'Email sudah digunakan',
    });
  }

  const statusCode = error.statusCode || 500;

  return response.status(statusCode).json({
    status: 'failed',
    message:
      statusCode === 500
        ? 'Terjadi kesalahan pada server'
        : error.message,
  });
};

export default errorHandler;
