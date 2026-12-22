import { AppError } from '../errors/AppError';

import { Course } from '../../domain/entities/Course';
import {
  CreateCourseData,
  ICourseRepository,
  UpdateCourseData,
} from '../../domain/repositories/ICourseRepository';

export class CourseService {
  constructor(
    private readonly courseRepository: ICourseRepository
  ) {}

  async createCourse(
    instructorId: string,
    input: Omit<CreateCourseData, 'instructorId'>
  ): Promise<Course> {
    const title = input.title.trim();
    const description = input.description.trim();
    const category = input.category.trim();

    if (!title || !description || !category) {
      throw new AppError(
        'Title, description and category are required.',
        400
      );
    }

    return this.courseRepository.create({
      ...input,
      instructorId,
      title,
      description,
      category,
      status: input.status ?? 'draft',
      chapters: input.chapters ?? [],
    });
  }

  async getPublishedCourses(): Promise<Course[]> {
    return this.courseRepository.findPublished();
  }

  async getInstructorCourses(instructorId: string): Promise<Course[]> {
    return this.courseRepository.findByInstructor(instructorId);
  }

  async getCourseById(courseId: string): Promise<Course> {
    const course = await this.courseRepository.findById(courseId);

    if (!course) {
      throw new AppError('Course not found.', 404);
    }

    return course;
  }

  async updateCourse(
    courseId: string,
    instructorId: string,
    input: UpdateCourseData
  ): Promise<Course> {
    const existingCourse = await this.getCourseById(courseId);

    if (existingCourse.instructorId !== instructorId) {
      throw new AppError(
        'You are not allowed to modify this course.',
        403
      );
    }

    const updatedCourse = await this.courseRepository.update(
      courseId,
      input
    );

    if (!updatedCourse) {
      throw new AppError('Course could not be updated.', 500);
    }

    return updatedCourse;
  }

  async deleteCourse(
    courseId: string,
    instructorId: string
  ): Promise<void> {
    const existingCourse = await this.getCourseById(courseId);

    if (existingCourse.instructorId !== instructorId) {
      throw new AppError(
        'You are not allowed to delete this course.',
        403
      );
    }

    const deleted = await this.courseRepository.delete(courseId);

    if (!deleted) {
      throw new AppError('Course could not be deleted.', 500);
    }
  }
}