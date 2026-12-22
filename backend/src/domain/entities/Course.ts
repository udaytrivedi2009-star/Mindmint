export type CourseStatus = 'draft' | 'published';

export interface CourseLesson {
  id: string;
  title: string;
  description: string;
  type: 'video' | 'text' | 'quiz';
  contentUrl?: string;
  textContent?: string;
  order: number;
}

export interface CourseChapter {
  id: string;
  title: string;
  description: string;
  order: number;
  lessons: CourseLesson[];
}

export interface Course {
  id: string;
  instructorId: string;
  title: string;
  description: string;
  category: string;
  thumbnailUrl?: string;
  status: CourseStatus;
  chapters: CourseChapter[];
  createdAt: Date;
  updatedAt: Date;
}