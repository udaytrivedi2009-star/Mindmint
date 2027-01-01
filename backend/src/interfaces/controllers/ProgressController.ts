
import { Request, Response, NextFunction } from 'express';

import { ProgressService } from '../../application/services/ProgressService';
import { AppError } from '../../application/errors/AppError';

export class ProgressController {
  constructor(
    private readonly progressService: ProgressService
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

  private getLessonId(req: Request): string {
    const lessonId = req.params.lessonId;

    if (typeof lessonId !== 'string' || !lessonId.trim()) {
      throw new AppError('A valid lesson ID is required.', 400);
    }

    return lessonId;
  }

  // Mark a lesson as completed.
  completeLesson = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const studentId = this.getUserId(req);
      const courseId = this.getCourseId(req);
      const lessonId = this.getLessonId(req);

      const progress = await this.progressService.completeLesson(
        studentId,
        courseId,
        lessonId
      );

      res.status(200).json({
        success: true,
        message: 'Lesson marked as completed successfully.',
        data: progress,
      });
    } catch (error) {
      next(error);
    }
  };

  // Get progress for a particular course.
  getCourseProgress = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const studentId = this.getUserId(req);
      const courseId = this.getCourseId(req);

      const progress = await this.progressService.getCourseProgress(
        studentId,
        courseId
      );

      res.status(200).json({
        success: true,
        message: 'Course progress retrieved successfully.',
        data: progress,
      });
    } catch (error) {
      next(error);
    }
  };

  // Get progress across all courses for the logged-in student.
  getMyProgress = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const studentId = this.getUserId(req);

      const progress = await this.progressService.getStudentProgress(
        studentId
      );

      res.status(200).json({
        success: true,
        message: 'Student progress retrieved successfully.',
        data: progress,
      });
    } catch (error) {
      next(error);
    }
  };
}
