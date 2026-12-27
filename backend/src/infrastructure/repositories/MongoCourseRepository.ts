// Holds the MongoDB course repository.


import Course, { ICourse } from "../../models/Course";
import { ICourseRepository } from "../../domain/repositories/ICourseRepository";

export class MongoCourseRepository implements ICourseRepository {
  async create(data: Partial<ICourse>): Promise<ICourse> {
    return await Course.create(data);
  }

  async findById(id: string): Promise<ICourse | null> {
    return await Course.findById(id).exec();
  }

  async findAll(): Promise<ICourse[]> {
    return await Course.find().exec();
  }

  async findPublished(): Promise<ICourse[]> {
    return await Course.find({ isPublished: true }).exec();
  }

  async findByInstructor(instructorId: string): Promise<ICourse[]> {
    return await Course.find({
      instructor: instructorId
    }).exec();
  }

  async update(
    id: string,
    data: Partial<ICourse>
  ): Promise<ICourse | null> {
    return await Course.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true
    }).exec();
  }

  async delete(id: string): Promise<ICourse | null> {
    return await Course.findByIdAndDelete(id).exec();
  }
}
