
import { ICourse } from "../../models/Course";

export interface ICourseRepository {
  create(data: Partial<ICourse>): Promise<ICourse>;
  findById(id: string): Promise<ICourse | null>;
  findAll(): Promise<ICourse[]>;
  findPublished(): Promise<ICourse[]>;
  findByInstructor(instructorId: string): Promise<ICourse[]>;
  update(id: string, data: Partial<ICourse>): Promise<ICourse | null>;
  delete(id: string): Promise<ICourse | null>;
}
