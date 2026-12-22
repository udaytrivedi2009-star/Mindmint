import {
  Course,
  CourseChapter,
  CourseStatus,
} from '../entities/Course';

export interface CreateCourseData {
  instructorId: string;
  title: string;
  description: string;
  category: string;
  thumbnailUrl?: string;
  status?: CourseStatus;
  chapters?: CourseChapter[];
}

export interface UpdateCourseData {
  title?: string;
  description?: string;
  category?: string;
  thumbnailUrl?: string;
  status?: CourseStatus;
  chapters?: CourseChapter[];
}

export interface ICourseRepository {
  create(data: CreateCourseData): Promise<Course>;

  findById(id: string): Promise<Course | null>;

  findPublished(): Promise<Course[]>;

  findByInstructor(instructorId: string): Promise<Course[]>;

  update(
    id: string,
    data: UpdateCourseData
  ): Promise<Course | null>;

  delete(id: string): Promise<boolean>;
}