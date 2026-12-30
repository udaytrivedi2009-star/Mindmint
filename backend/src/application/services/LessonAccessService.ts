
import { AppError } from '../errors/AppError';
import { ICourseRepository } from '../../domain/repositories/ICourseRepository';
import { IEnrollmentRepository } from '../../domain/repositories/IEnrollmentRepository';
import { CourseLesson } from '../../domain/entities/Course';

export class LessonAccessService {
  constructor(
    private readonly courseRepository: ICourseRepository,
    private readonly enrollmentRepository: IEnrollmentRepository
  ) {}

  async getLessonContent(
    studentId: string,
    courseId: string,
    lessonId: string
  ): Promise<CourseLesson> {
    if (!studentId || !courseId || !lessonId) {
      throw new AppError('Student ID, course ID and lesson ID are required.', 400);
    }

    // Check whether the course exists.
    const course = await this.courseRepository.findById(courseId);

    if (!course) {
      throw new AppError('Course not found.', 404);
    }

    // Check whether the student is enrolled in this course.
    const enrollment =
      await this.enrollmentRepository.findByStudentAndCourse(
        studentId,
        courseId
      );

    if (!enrollment) {
      throw new AppError(
        'You must be enrolled in this course to access its lessons.',
        403
      );
    }

    // Find the requested lesson inside the course chapters.
    let requestedLesson: CourseLesson | undefined;

    for (const chapter of course.chapters) {
      const lesson = chapter.lessons.find(
        (item) => item.id === lessonId
      );

      if (lesson) {
        requestedLesson = lesson;
        break;
      }
    }

    if (!requestedLesson) {
      throw new AppError('Lesson not found in this course.', 404);
    }

    // Return lesson content only after enrollment verification.
    return requestedLesson;
  }
}
