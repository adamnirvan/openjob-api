import { connectRedis, closeRedis } from '../src/config/redis.js';
import {
  connectRabbitMQ,
  closeRabbitMQ,
} from '../src/config/rabbitmq.js';

const testInfrastructure = async () => {
  try {
    // Test Redis
    const redis = await connectRedis();
    const redisResponse = await redis.ping();

    console.log('Redis:', redisResponse);

    // Test RabbitMQ
    const channel = await connectRabbitMQ();

    console.log(
      'RabbitMQ: Connected successfully',
    );

    await channel.assertQueue('openjob_test_queue', {
      durable: true,
    });

    console.log('RabbitMQ: Queue created successfully');
  } catch (error) {
    console.error('Infrastructure test failed:', error);
    process.exitCode = 1;
  } finally {
    await closeRedis();
    await closeRabbitMQ();
  }
};

await testInfrastructure();