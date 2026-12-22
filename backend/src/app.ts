import cors from 'cors';
import express, { Express } from 'express';

import { AuthController } from './interfaces/controllers/AuthController';
import { createAuthRoutes } from './interfaces/routes/auth.routes';
import { errorHandler } from './interfaces/middleware/errorHandler';

export const createApp = (
  authController?: AuthController
): Express => {
  const app = express();

  app.use(cors());
  app.use(express.json());

  // Health check
  app.get('/api/health', (_request, response) => {
    response.status(200).json({
      success: true,
      status: 'ok',
      message: 'LMS backend is running.',
    });
  });

  // Authentication routes
  if (authController) {
    app.use('/api/auth', createAuthRoutes(authController));
  }

  // Global error handler
  app.use(errorHandler);

  return app;
};