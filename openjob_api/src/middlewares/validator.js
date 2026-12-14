const validate = (schema) => (request, response, next) => {
  const { error, value } = schema.validate(request.body);

  if (error) {
    return response.status(400).json({
      status: 'failed',
      message: error.message,
    });
  }

  request.body = value;

  return next();
};

export default validate;