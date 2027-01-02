export type CourseDifficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export type CourseStatus = 'Published' | 'Draft' | 'Archived';

export interface Course {
  id: string;
  title: string;
  category: string;
  difficulty: CourseDifficulty;
  instructorName: string;
  instructorId?: string;
  enrollmentsCount: number;
  lessonsCount: number;
  durationHours: number;
  status: CourseStatus;
  prerequisites?: string;
  description: string;
  updatedAt: string;
}

export interface CreateCoursePayload {
  title: string;
  category: string;
  difficulty: CourseDifficulty;
  prerequisites?: string;
  description: string;
  status: CourseStatus;
  lessonsCount?: number;
  durationHours?: number;
}

export type UpdateCoursePayload = Partial<CreateCoursePayload>;

export interface CourseEnrollmentRecord {
  id: string;
  studentName: string;
  studentEmail: string;
  scholarId: string;
  enrolledAt: string;
  progressPercent: number;
}

export interface CourseListResult {
  courses: Course[];
  isPreviewData: boolean;
}

export interface CourseMutationResult {
  course: Course;
  isPreviewData: boolean;
}

export interface CourseEnrollmentsResult {
  enrollments: CourseEnrollmentRecord[];
  isPreviewData: boolean;
}

