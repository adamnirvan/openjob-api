import { redisClient } from '../config/redis.js';

const CACHE_TTL = 60 * 60;

const cacheResponse = (keyGenerator) => {
  return async (request, response, next) => {
    const key = keyGenerator(request);

    try {
      const cachedData = await redisClient.get(key);

      if (cachedData) {
        response.set('X-Data-Source', 'cache');

        return response
          .status(200)
          .json(JSON.parse(cachedData));
      }
    } catch (error) {
      console.error('[Redis] Cache read failed:', error.message);
    }

    const originalJson = response.json.bind(response);

    response.json = (data) => {
      if (
        response.statusCode >= 200 &&
        response.statusCode < 300
      ) {
        response.set('X-Data-Source', 'database');

        return redisClient
          .set(key, JSON.stringify(data), {
            EX: CACHE_TTL,
          })
          .catch((error) => {
            console.error(
              '[Redis] Cache write failed:',
              error.message,
            );
          })
          .then(() => originalJson(data));
      }

      return originalJson(data);
    };

    return next();
  };
};

const invalidateCache = (keyGenerator) => {
  return async (request, response, next) => {
    try {
      const keys = keyGenerator(request).filter(Boolean);

      if (keys.length > 0) {
        await redisClient.del(keys);
      }
    } catch (error) {
      console.error(
        '[Redis] Cache invalidation failed:',
        error.message,
      );
    }

    return next();
  };
};

export { cacheResponse, invalidateCache };