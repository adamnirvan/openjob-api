import 'dotenv/config';
import { startApplicationNotificationConsumer } from './services/application-notification-consumer.js';

const startServer = async () => {
  try {
    await startApplicationNotificationConsumer();
  } catch (error) {
    console.error('[Consumer] Failed to start:', error);
    process.exit(1);
  }
};

startServer();
