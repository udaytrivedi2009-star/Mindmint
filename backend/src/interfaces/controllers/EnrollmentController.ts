import { Request, Response, NextFunction } from 'express';

import { EnrollmentService } from '../../application/services/EnrollmentService';
import { AppError } from '../../application/errors/AppError';

export class EnrollmentController {
  constructor(
    private readonly enrollmentService: EnrollmentService
  ) {}

  private getUserId(req: Request): string {
    if (!req.user) {
      throw new AppError('Authentication is required.', 401);
    }

    return req.user.id;
  }

  private getCourseId(req: Request): string {
    const courseId = req.params.courseId;

    if (typeof courseId !== 'string' || !courseId.trim()) {
      throw new AppError('A valid course ID is required.', 400);
    }

    return courseId;
  }

  private getEnrollmentId(req: Request): string {
    const enrollmentId = req.params.enrollmentId;

    if (
      typeof enrollmentId !== 'string' ||
      !enrollmentId.trim()
    ) {
      throw new AppError('A valid enrollment ID is required.', 400);
    }

    return enrollmentId;
  }

  // Student enrolls in a course
  enrollInCourse = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const studentId = this.getUserId(req);
      const courseId = this.getCourseId(req);

      const enrollment =
        await this.enrollmentService.enrollStudent(
          studentId,
          courseId
        );

      res.status(201).json({
        success: true,
        message: 'Successfully enrolled in the course.',
        data: enrollment,
      });
    } catch (error) {
      next(error);
    }
  };

  // Get all courses enrolled by the logged-in student
  getMyEnrollments = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const studentId = this.getUserId(req);

      const enrollments =
        await this.enrollmentService.getStudentEnrollments(
          studentId
        );

      res.status(200).json({
        success: true,
        message: 'Student enrollments retrieved successfully.',
        data: enrollments,
      });
    } catch (error) {
      next(error);
    }
  };

  // Instructor views students enrolled in their course
  getCourseEnrollments = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const courseId = this.getCourseId(req);

      const enrollments =
        await this.enrollmentService.getCourseEnrollments(
          courseId
        );

      res.status(200).json({
        success: true,
        message: 'Course enrollments retrieved successfully.',
        data: enrollments,
      });
    } catch (error) {
      next(error);
    }
  };

  // Get one enrollment by ID
  getEnrollmentById = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const enrollmentId = this.getEnrollmentId(req);

      const enrollment =
        await this.enrollmentService.getEnrollmentById(
          enrollmentId
        );

      // Students can only view their own enrollment.
      // Instructors can view enrollments for their courses.
      if (
        req.user?.role === 'student' &&
        enrollment.studentId !== req.user.id
      ) {
        throw new AppError(
          'You are not allowed to view this enrollment.',
          403
        );
      }

      if (req.user?.role === 'instructor') {
        // Ownership of the course must be verified by the
        // service/repository before allowing instructor access.
        throw new AppError(
          'Instructor enrollment detail access is not available yet.',
          403
        );
      }

      res.status(200).json({
        success: true,
        message: 'Enrollment retrieved successfully.',
        data: enrollment,
      });
    } catch (error) {
      next(error);
    }
  };
}