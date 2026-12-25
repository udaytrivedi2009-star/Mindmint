export interface Progress {
  id: string;
  studentId: string;
  courseId: string;
  completedLessonIds: string[];
  completionPercentage: number;
  completedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface CompleteLessonData {
  studentId: string;
  courseId: string;
  lessonId: string;
}