
import { Request, Response, NextFunction } from 'express';

import { LessonAccessService } from '../../application/services/LessonAccessService';
import { AppError } from '../../application/errors/AppError';

export class LessonAccessController {
  constructor(
    private readonly lessonAccessService: LessonAccessService
  ) {}

  getLessonContent = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      if (!req.user) {
        throw new AppError('Authentication is required.', 401);
      }

      const courseId = req.params.courseId;
      const lessonId = req.params.lessonId;

      if (
        typeof courseId !== 'string' ||
        !courseId.trim() ||
        typeof lessonId !== 'string' ||
        !lessonId.trim()
      ) {
        throw new AppError('Valid course ID and lesson ID are required.', 400);
      }

      const lesson =
        await this.lessonAccessService.getLessonContent(
          req.user.id,
          courseId,
          lessonId
        );

      res.status(200).json({
        success: true,
        message: 'Lesson content retrieved successfully.',
        data: lesson,
      });
    } catch (error) {
      next(error);
    }
  };
}
