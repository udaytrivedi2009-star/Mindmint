
import { Router } from 'express';

import { ProgressController } from '../controllers/ProgressController';
import { authMiddleware } from '../middleware/auth';
import { authorizeRoles } from '../middleware/rbac';

export const createProgressRoutes = (
  progressController: ProgressController
): Router => {
  const router = Router();

  // All progress routes require an authenticated student.
  router.use(authMiddleware);
  router.use(authorizeRoles('student'));

  // Mark a lesson as completed.
  router.post(
    '/:courseId/lessons/:lessonId/complete',
    progressController.completeLesson
  );

  // Get progress for one course.
  router.get(
    '/:courseId',
    progressController.getCourseProgress
  );

  // Get progress across all courses for the logged-in student.
  router.get(
    '/my-progress',
    progressController.getMyProgress
  );

  return router;
};
