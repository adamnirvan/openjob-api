import 'dotenv/config';

import express from 'express';

import serverConfig from './config/server.js';
import { connectRedis } from './config/redis.js';

import usersRoutes from './routes/users-routes.js';
import companiesRoutes from './routes/companies-routes.js';
import authenticationsRoutes from './routes/authentications-routes.js';
import categoriesRoutes from './routes/categories-routes.js';
import jobsRoutes from './routes/jobs-routes.js';
import bookmarksRoutes from './routes/bookmarks-routes.js';
import applicationsRoutes from './routes/applications-routes.js';
import profileRoutes from './routes/profile-routes.js';
import documentsRoutes from './routes/documents-routes.js';
import { startApplicationNotificationConsumer } from './services/application-notification-consumer.js';

import errorHandler from './middlewares/error-handler.js';

const app = express();

app.use(express.json());

app.use('/users', usersRoutes);
app.use('/companies', companiesRoutes);
app.use('/authentications', authenticationsRoutes);
app.use('/categories', categoriesRoutes);
app.use('/jobs', jobsRoutes);
app.use('/bookmarks', bookmarksRoutes);
app.use('/applications', applicationsRoutes);
app.use('/profile', profileRoutes);
app.use('/documents', documentsRoutes);

app.use(errorHandler);

const startServer = async () => {
  try {
    await connectRedis();
    await startApplicationNotificationConsumer();

    app.listen(serverConfig.port, serverConfig.host, () => {
      console.log(
        `Server running at http://${serverConfig.host}:${serverConfig.port}`,
      );
    });
  } catch (error) {
    console.error('[Server] Failed to start:', error);
    process.exit(1);
  }
};

startServer();