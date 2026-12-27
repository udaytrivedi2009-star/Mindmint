// Holds the MongoDB enrollment repository.

import Enrollment, { IEnrollment } from "../../models/Enrollment";
import { IEnrollmentRepository } from "../../domain/repositories/IEnrollmentRepository";

export class MongoEnrollmentRepository implements IEnrollmentRepository {
  async create(data: Partial<IEnrollment>): Promise<IEnrollment> {
    return await Enrollment.create(data);
  }

  async findById(id: string): Promise<IEnrollment | null> {
    return await Enrollment.findById(id).exec();
  }

  async findAll(): Promise<IEnrollment[]> {
    return await Enrollment.find().exec();
  }

  async findByStudent(studentId: string): Promise<IEnrollment[]> {
    return await Enrollment.find({
      student: studentId
    }).exec();
  }

  async findByCourse(courseId: string): Promise<IEnrollment[]> {
    return await Enrollment.find({
      course: courseId
    }).exec();
  }

  async findByStudentAndCourse(
    studentId: string,
    courseId: string
  ): Promise<IEnrollment | null> {
    return await Enrollment.findOne({
      student: studentId,
      course: courseId
    }).exec();
  }

  async update(
    id: string,
    data: Partial<IEnrollment>
  ): Promise<IEnrollment | null> {
    return await Enrollment.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true
    }).exec();
  }

  async delete(id: string): Promise<IEnrollment | null> {
    return await Enrollment.findByIdAndDelete(id).exec();
  }
}

