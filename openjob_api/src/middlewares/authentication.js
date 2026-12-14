import jwt from 'jsonwebtoken';

const authentication = (request, response, next) => {
  const authorization = request.headers.authorization;

  if (!authorization || !authorization.startsWith('Bearer ')) {
    return response.status(401).json({
      status: 'failed',
      message: 'Missing authentication',
    });
  }

  const accessToken = authorization.split(' ')[1];

  if (!accessToken) {
    return response.status(401).json({
      status: 'failed',
      message: 'Invalid authentication',
    });
  }

  try {
    const payload = jwt.verify(
      accessToken,
      process.env.ACCESS_TOKEN_KEY,
    );

    if (!payload.id) {
      return response.status(401).json({
        status: 'failed',
        message: 'Invalid authentication',
      });
    }

    request.auth = payload;

    return next();
  } catch {
    return response.status(401).json({
      status: 'failed',
      message: 'Invalid authentication',
    });
  }
};

export default authentication;