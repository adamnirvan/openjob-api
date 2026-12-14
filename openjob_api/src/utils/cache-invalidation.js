import { redisClient } from '../config/redis.js';

const invalidateCache = async (...keys) => {
  const validKeys = keys.filter(Boolean);

  if (validKeys.length === 0) {
    return;
  }

  try {
    await redisClient.del(validKeys);
  } catch (error) {
    console.error(
      '[Redis] Cache invalidation failed:',
      error.message,
    );
  }
};

export { invalidateCache };