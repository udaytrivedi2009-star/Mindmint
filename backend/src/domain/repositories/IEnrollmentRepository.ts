// Defines the enrollment repository contract.

import { IEnrollment } from "../../models/Enrollment";

export interface IEnrollmentRepository {
  create(data: Partial<IEnrollment>): Promise<IEnrollment>;
  findById(id: string): Promise<IEnrollment | null>;
  findAll(): Promise<IEnrollment[]>;
  findByStudent(studentId: string): Promise<IEnrollment[]>;
  findByCourse(courseId: string): Promise<IEnrollment[]>;
  findByStudentAndCourse(
    studentId: string,
    courseId: string
  ): Promise<IEnrollment | null>;
  update(id: string, data: Partial<IEnrollment>): Promise<IEnrollment | null>;
  delete(id: string): Promise<IEnrollment | null>;
}

