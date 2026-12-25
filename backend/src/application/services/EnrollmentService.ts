import { AppError } from '../errors/AppError';

import { Enrollment } from '../../domain/entities/Enrollment';

import {
  CreateEnrollmentData,
  IEnrollmentRepository,
} from '../../domain/repositories/IEnrollmentRepository';

import { ICourseRepository } from '../../domain/repositories/ICourseRepository';

export class EnrollmentService {
  constructor(
    private readonly enrollmentRepository: IEnrollmentRepository,
    private readonly courseRepository: ICourseRepository
  ) {}

  // Enroll a student in a course
  async enrollStudent(
    studentId: string,
    courseId: string
  ): Promise<Enrollment> {
    if (!studentId || !courseId) {
      throw new AppError(
        'Student ID and course ID are required.',
        400
      );
    }

    // Check whether the course exists
    const course = await this.courseRepository.findById(courseId);

    if (!course) {
      throw new AppError('Course not found.', 404);
    }

    // Students can only enroll in published courses
    if (course.status !== 'published') {
      throw new AppError(
        'You cannot enroll in an unpublished course.',
        400
      );
    }

    // Check whether the student is already enrolled
    const existingEnrollment =
      await this.enrollmentRepository.findByStudentAndCourse(
        studentId,
        courseId
      );

    if (existingEnrollment) {
      throw new AppError(
        'You are already enrolled in this course.',
        409
      );
    }

    // Create enrollment
    const enrollment =
      await this.enrollmentRepository.create({
        studentId,
        courseId,
      });

    return enrollment;
  }

  // Get all courses in which a student is enrolled
  async getStudentEnrollments(
    studentId: string
  ): Promise<Enrollment[]> {
    if (!studentId) {
      throw new AppError('Student ID is required.', 400);
    }

    return this.enrollmentRepository.findByStudent(studentId);
  }

  // Get all students enrolled in a particular course
  async getCourseEnrollments(
    courseId: string
  ): Promise<Enrollment[]> {
    if (!courseId) {
      throw new AppError('Course ID is required.', 400);
    }

    const course = await this.courseRepository.findById(courseId);

    if (!course) {
      throw new AppError('Course not found.', 404);
    }

    return this.enrollmentRepository.findByCourse(courseId);
  }

  // Get one enrollment by its ID
  async getEnrollmentById(
    enrollmentId: string
  ): Promise<Enrollment> {
    const enrollment =
      await this.enrollmentRepository.findById(enrollmentId);

    if (!enrollment) {
      throw new AppError('Enrollment not found.', 404);
    }

    return enrollment;
  }
}