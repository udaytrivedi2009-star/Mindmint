import { Router } from 'express';

import { EnrollmentController } from '../controllers/EnrollmentController';

import { authMiddleware } from '../middleware/auth';
import { authorizeRoles } from '../middleware/rbac';

export const createEnrollmentRoutes = (
  enrollmentController: EnrollmentController
): Router => {
  const router = Router();

  // Student enrolls in a course
  router.post(
    '/:courseId',
    authMiddleware,
    authorizeRoles('student'),
    enrollmentController.enrollInCourse
  );

  // Student views their own enrollments
  router.get(
    '/my-enrollments',
    authMiddleware,
    authorizeRoles('student'),
    enrollmentController.getMyEnrollments
  );

  // Instructor views enrollments for a course
  router.get(
    '/course/:courseId',
    authMiddleware,
    authorizeRoles('instructor'),
    enrollmentController.getCourseEnrollments
  );

  // View one enrollment
  router.get(
    '/details/:enrollmentId',
    authMiddleware,
    authorizeRoles('student', 'instructor'),
    enrollmentController.getEnrollmentById
  );

  return router;
};