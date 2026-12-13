import 'dotenv/config';
import { createClient } from 'redis';

const redisClient = createClient({
  url: process.env.REDIS_HOST,
});

redisClient.on('error', (error) => {
  console.error('[Redis] Error:', error.message);
});

const connectRedis = async () => {
  if (!redisClient.isOpen) {
    await redisClient.connect();
  }

  console.log('[Redis] Connected');
};

export { redisClient, connectRedis };