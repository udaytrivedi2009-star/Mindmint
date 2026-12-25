import { Progress } from '../entities/Progress';

export interface IProgressRepository {
  findByStudentAndCourse(
    studentId: string,
    courseId: string
  ): Promise<Progress | null>;

  create(
    studentId: string,
    courseId: string
  ): Promise<Progress>;

  markLessonCompleted(
    studentId: string,
    courseId: string,
    lessonId: string
  ): Promise<Progress>;

  findByStudent(studentId: string): Promise<Progress[]>;

  findByCourse(courseId: string): Promise<Progress[]>;
}