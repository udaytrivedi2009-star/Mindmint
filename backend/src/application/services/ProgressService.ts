import { AppError } from '../errors/AppError';

import { Progress } from '../../domain/entities/Progress';

import { IProgressRepository } from '../../domain/repositories/IProgressRepository';
import { IEnrollmentRepository } from '../../domain/repositories/IEnrollmentRepository';
import { ICourseRepository } from '../../domain/repositories/ICourseRepository';

export class ProgressService {
  constructor(
    private readonly progressRepository: IProgressRepository,
    private readonly enrollmentRepository: IEnrollmentRepository,
    private readonly courseRepository: ICourseRepository
  ) {}

  // Mark a lesson as completed
  async completeLesson(
    studentId: string,
    courseId: string,
    lessonId: string
  ): Promise<Progress> {
    if (!studentId || !courseId || !lessonId) {
      throw new AppError(
        'Student ID, course ID and lesson ID are required.',
        400
      );
    }

    // Verify course existence
    const course = await this.courseRepository.findById(courseId);

    if (!course) {
      throw new AppError('Course not found.', 404);
    }

    // Verify student enrollment
    const enrollment =
      await this.enrollmentRepository.findByStudentAndCourse(
        studentId,
        courseId
      );

    if (!enrollment) {
      throw new AppError(
        'You must enroll in this course before completing lessons.',
        403
      );
    }

    // Find all lessons in course order
    const lessons = course.chapters
      .slice()
      .sort((a, b) => a.order - b.order)
      .flatMap((chapter) =>
        chapter.lessons
          .slice()
          .sort((a, b) => a.order - b.order)
      );

    if (lessons.length === 0) {
      throw new AppError(
        'This course does not contain any lessons.',
        400
      );
    }

    const lessonIndex = lessons.findIndex(
      (lesson) => lesson.id === lessonId
    );

    if (lessonIndex === -1) {
      throw new AppError('Lesson not found in this course.', 404);
    }

    // Get existing progress
    let progress =
      await this.progressRepository.findByStudentAndCourse(
        studentId,
        courseId
      );

    // Create progress record if it does not exist
    if (!progress) {
      progress = await this.progressRepository.create(
        studentId,
        courseId
      );
    }

    // Already completed lessons remain completed
    if (progress.completedLessonIds.includes(lessonId)) {
      return progress;
    }

    // Enforce sequential progression
    const previousLessons = lessons.slice(0, lessonIndex);

    const allPreviousLessonsCompleted = previousLessons.every(
      (lesson) =>
        progress!.completedLessonIds.includes(lesson.id)
    );

    if (!allPreviousLessonsCompleted) {
      throw new AppError(
        'Complete the previous lessons before proceeding.',
        400
      );
    }

    // Mark lesson as completed
    const updatedProgress =
      await this.progressRepository.markLessonCompleted(
        studentId,
        courseId,
        lessonId
      );

    return updatedProgress;
  }

  // Get progress for one course
  async getCourseProgress(
    studentId: string,
    courseId: string
  ): Promise<Progress> {
    const enrollment =
      await this.enrollmentRepository.findByStudentAndCourse(
        studentId,
        courseId
      );

    if (!enrollment) {
      throw new AppError(
        'You are not enrolled in this course.',
        403
      );
    }

    const course = await this.courseRepository.findById(courseId);

    if (!course) {
      throw new AppError('Course not found.', 404);
    }

    const progress =
      await this.progressRepository.findByStudentAndCourse(
        studentId,
        courseId
      );

    if (progress) {
      return progress;
    }

    return {
      id: '',
      studentId,
      courseId,
      completedLessonIds: [],
      completionPercentage: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
  }

  // Get progress across all courses for a student
  async getStudentProgress(
    studentId: string
  ): Promise<Progress[]> {
    if (!studentId) {
      throw new AppError('Student ID is required.', 400);
    }

    return this.progressRepository.findByStudent(studentId);
  }

  // Get progress for all students in a course
  async getCourseStudentsProgress(
    courseId: string
  ): Promise<Progress[]> {
    const course = await this.courseRepository.findById(courseId);

    if (!course) {
      throw new AppError('Course not found.', 404);
    }

    return this.progressRepository.findByCourse(courseId);
  }
}