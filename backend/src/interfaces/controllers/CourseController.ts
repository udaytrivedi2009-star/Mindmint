
import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';

import { CourseService } from '../../application/services/CourseService';
import { AppError } from '../../application/errors/AppError';

const createCourseSchema = z.object({
  title: z.string().trim().min(1, 'Course title is required.'),
  description: z.string().trim().min(1, 'Course description is required.'),
  category: z.string().trim().min(1, 'Course category is required.'),
  thumbnailUrl: z.string().url().optional(),
  status: z.enum(['draft', 'published']).optional(),
});

const updateCourseSchema = createCourseSchema.partial();

export class CourseController {
  constructor(
    private readonly courseService: CourseService
  ) {}

  private getInstructorId(req: Request): string {
    if (!req.user || req.user.role !== 'instructor') {
      throw new AppError('Instructor access is required.', 403);
    }

    return req.user.id;
  }

  private getCourseId(req: Request): string {
    const courseId = req.params.id;

    if (typeof courseId !== 'string' || !courseId.trim()) {
      throw new AppError('A valid course ID is required.', 400);
    }

    return courseId;
  }

  createCourse = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const instructorId = this.getInstructorId(req);
      const validation = createCourseSchema.safeParse(req.body);

      if (!validation.success) {
        throw new AppError(
          validation.error.issues[0]?.message ?? 'Invalid course data.',
          400
        );
      }

      const course = await this.courseService.createCourse(
        instructorId,
        validation.data
      );

      res.status(201).json({
        success: true,
        message: 'Course created successfully.',
        data: course,
      });
    } catch (error) {
      next(error);
    }
  };

  getPublishedCourses = async (
    _req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const courses = await this.courseService.getPublishedCourses();

      res.status(200).json({
        success: true,
        data: courses,
      });
    } catch (error) {
      next(error);
    }
  };

  getInstructorCourses = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const instructorId = this.getInstructorId(req);

      const courses = await this.courseService.getInstructorCourses(
        instructorId
      );

      res.status(200).json({
        success: true,
        data: courses,
      });
    } catch (error) {
      next(error);
    }
  };

  getCourseById = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const courseId = this.getCourseId(req);

      const course = await this.courseService.getCourseById(courseId);

      res.status(200).json({
        success: true,
        data: course,
      });
    } catch (error) {
      next(error);
    }
  };

  updateCourse = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const instructorId = this.getInstructorId(req);
      const courseId = this.getCourseId(req);
      const validation = updateCourseSchema.safeParse(req.body);

      if (!validation.success) {
        throw new AppError(
          validation.error.issues[0]?.message ?? 'Invalid course data.',
          400
        );
      }

      if (Object.keys(validation.data).length === 0) {
        throw new AppError(
          'Provide at least one field to update.',
          400
        );
      }

      const course = await this.courseService.updateCourse(
        courseId,
        instructorId,
        validation.data
      );

      res.status(200).json({
        success: true,
        message: 'Course updated successfully.',
        data: course,
      });
    } catch (error) {
      next(error);
    }
  };

  deleteCourse = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const instructorId = this.getInstructorId(req);
      const courseId = this.getCourseId(req);

      await this.courseService.deleteCourse(
        courseId,
        instructorId
      );

      res.status(200).json({
        success: true,
        message: 'Course deleted successfully.',
      });
    } catch (error) {
      next(error);
    }
  };
}
