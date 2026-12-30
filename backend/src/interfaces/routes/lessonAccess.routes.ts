
import { Router } from 'express';

import { LessonAccessController } from '../controllers/LessonAccessController';
import { authMiddleware } from '../middleware/auth';
import { authorizeRoles } from '../middleware/rbac';

export const createLessonAccessRoutes = (
  lessonAccessController: LessonAccessController
): Router => {
  const router = Router();

  router.get(
    '/:courseId/lessons/:lessonId',
    authMiddleware,
    authorizeRoles('student'),
    lessonAccessController.getLessonContent
  );

  return router;
};
