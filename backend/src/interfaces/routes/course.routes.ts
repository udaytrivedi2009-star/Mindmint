import { Router } from 'express';

import { CourseController } from '../controllers/CourseController';
import { authMiddleware } from '../middleware/auth';
import { authorizeRoles } from '../middleware/rbac';

export const createCourseRoutes = (
  courseController: CourseController
): Router => {
  const router = Router();

  // Anyone can view published courses.
  router.get('/', courseController.getPublishedCourses);

  // Only instructors can create courses.
  router.post(
    '/',
    authMiddleware,
    authorizeRoles('instructor'),
    courseController.createCourse
  );

  // An instructor can view their own courses.
  router.get(
    '/mine',
    authMiddleware,
    authorizeRoles('instructor'),
    courseController.getInstructorCourses
  );

  // Only the owning instructor can update or delete a course.
  router.put(
    '/:id',
    authMiddleware,
    authorizeRoles('instructor'),
    courseController.updateCourse
  );

  router.delete(
    '/:id',
    authMiddleware,
    authorizeRoles('instructor'),
    courseController.deleteCourse
  );

  return router;
};