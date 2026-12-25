import { Enrollment } from '../entities/Enrollment';

export interface CreateEnrollmentData {
  studentId: string;
  courseId: string;
}

export interface IEnrollmentRepository {
  create(data: CreateEnrollmentData): Promise<Enrollment>;

  findById(id: string): Promise<Enrollment | null>;

  findByStudentAndCourse(
    studentId: string,
    courseId: string
  ): Promise<Enrollment | null>;

  findByStudent(studentId: string): Promise<Enrollment[]>;

  findByCourse(courseId: string): Promise<Enrollment[]>;

  updateStatus(
    id: string,
    status: 'active' | 'completed'
  ): Promise<Enrollment | null>;
}