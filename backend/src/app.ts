
import cors from 'cors';
import express, { Express } from 'express';

import { AuthController } from './interfaces/controllers/AuthController';
import { CourseController } from './interfaces/controllers/CourseController';
import { EnrollmentController } from './interfaces/controllers/EnrollmentController';
import { LessonAccessController } from './interfaces/controllers/LessonAccessController';
import { ProgressController } from './interfaces/controllers/ProgressController';

import { createAuthRoutes } from './interfaces/routes/auth.routes';
import { createCourseRoutes } from './interfaces/routes/course.routes';
import { createEnrollmentRoutes } from './interfaces/routes/enrollment.routes';
import { createLessonAccessRoutes } from './interfaces/routes/lessonAccess.routes';
import { createProgressRoutes } from './interfaces/routes/progress.routes';

import { errorHandler } from './interfaces/middleware/errorHandler';

interface AppDependencies {
  authController?: AuthController;
  courseController?: CourseController;
  enrollmentController?: EnrollmentController;
  lessonAccessController?: LessonAccessController;
  progressController?: ProgressController;
}

export const createApp = (
  dependencies: AppDependencies = {}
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
  if (dependencies.authController) {
    app.use(
      '/api/auth',
      createAuthRoutes(dependencies.authController)
    );
  }

  // Course routes
  if (dependencies.courseController) {
    app.use(
      '/api/courses',
      createCourseRoutes(dependencies.courseController)
    );
  }

  // Enrollment routes
  if (dependencies.enrollmentController) {
    app.use(
      '/api/enrollments',
      createEnrollmentRoutes(dependencies.enrollmentController)
    );
  }

  // Lesson content access routes
  if (dependencies.lessonAccessController) {
    app.use(
      '/api/lesson-access',
      createLessonAccessRoutes(dependencies.lessonAccessController)
    );
  }

  // Progress tracking routes
  if (dependencies.progressController) {
    app.use(
      '/api/progress',
      createProgressRoutes(dependencies.progressController)
    );
  }

  // Global error handler
  app.use(errorHandler);

  return app;
};
