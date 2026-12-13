const errorHandler = (error, request, response, next) => {
  console.error(error);
  if (error.code === '23505') {
    const isApplicationDuplicate = error.constraint === 'applications_user_job_unique';
    return response.status(isApplicationDuplicate ? 400 : 409).json({
      status: 'failed',
      message: isApplicationDuplicate
        ? 'User sudah melamar pekerjaan ini'
        : 'Data dengan nilai unik tersebut sudah tersedia',
    });
  }
  if (error.code === '23503') {
    return response.status(400).json({status:'failed',message:'Relasi data tidak valid'});
  }
  const statusCode = error.statusCode || 500;
  return response.status(statusCode).json({
    status: 'failed',
    message: statusCode === 500 ? 'Terjadi kesalahan pada server' : error.message,
  });
};
export default errorHandler;
