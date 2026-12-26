export type DifficultyLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export type CourseEnrollmentStatus = 'enrolled' | 'completed' | 'available' | 'saved';

export type AdminCourseStatus = 'Published' | 'Draft' | 'Archived';

export interface LessonMaterial {
  id: string;
  name: string;
  size: string;
  type: 'pdf' | 'zip' | 'notes';
}

export interface LessonItem {
  id: string;
  chapterId: string;
  chapterTitle: string;
  number: string;
  title: string;
  duration: string;
  lessonType: 'Video + Structured Reading' | 'Structured Text' | 'Downloadable Material' | 'Quiz';
  videoUrl?: string;
  summary: string;
  content: string[];
  codeSnippet?: string;
  materials: LessonMaterial[];
  completed: boolean;
  bookmarked?: boolean;
}

export interface CourseChapter {
  id: string;
  title: string;
  summary: string;
  status: 'Completed' | 'In Progress' | 'Upcoming';
  lessonCount: number;
  lessons: LessonItem[];
}

export interface Course {
  id: string;
  title: string;
  shortSpineTitle: string;
  volumeCode: string;
  category: 'Software Engineering' | 'Computer Science' | 'Design Craft' | 'Artificial Intelligence' | 'Cybersecurity';
  categoryKey: 'Engineering' | 'CS' | 'Design' | 'AI' | 'Security';
  instructor: string;
  department: string;
  difficulty: DifficultyLevel;
  durationHours: number;
  totalLessons: number;
  completedLessons: number;
  assessmentsCount: number;
  progress: number;
  rating: number;
  reviewCount: number;
  enrollments: number;
  description: string;
  prerequisites: string;
  objectives: string[];
  completionRequirements: string[];
  coverImage?: string;
  spineVariant: 'burgundy' | 'green' | 'gold';
  enrollmentStatus: CourseEnrollmentStatus;
  adminStatus: AdminCourseStatus;
  lastAccessedLabel: string;
  currentLessonId: string;
  chapters: CourseChapter[];
  createdAt: string;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: { id: string; label: string; isCode?: boolean }[];
  correctOptionId: string;
  explanation: string;
  reviewLessonLabel: string;
  points: number;
}

export interface Quiz {
  id: string;
  title: string;
  courseId: string;
  courseTitle: string;
  durationMinutes: number;
  passingScore: number;
  status: 'Published' | 'Proctored Exam' | 'Draft';
  dueDateLabel: string;
  questions: QuizQuestion[];
}

export interface QuizAttemptResult {
  quizId: string;
  quizTitle: string;
  courseId: string;
  courseTitle: string;
  answers: Record<string, string>;
  flaggedIds: string[];
  elapsedSeconds: number;
  submittedAt: string;
  scorePercent: number;
  correctCount: number;
  totalCount: number;
  passed: boolean;
  passingScore: number;
}

export interface CertificateRecord {
  id: string;
  studentId: string;
  studentName: string;
  courseId: string;
  courseTitle: string;
  issuedDate: string;
  status: 'Verified' | 'Revoked' | 'Pending';
  gradeLabel: string;
  isDemo: boolean;
}

export interface StudentRecord {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  registeredDate: string;
  enrolledCount: number;
  averageProgress: number;
  quizAverage: number;
  studyStreakDays: number;
  certificatesCount: number;
  status: 'Active' | 'Suspended';
  track: string;
  background: string;
}

export interface AnnouncementRecord {
  id: string;
  title: string;
  audience: string;
  message: string;
  publishedAt: string;
  status: 'Published' | 'Scheduled';
  author: string;
}

export interface AdminRoleRecord {
  id: string;
  name: string;
  email: string;
  roleTitle: string;
  coursesPermission: 'Full Access' | 'Edit & Publish' | 'View Only';
  examsPermission: 'Full Access' | 'Edit' | 'View Only';
  certificatesPermission: 'Issue & Revoke' | 'Issue' | 'View Only';
  active: boolean;
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  actorCode: string;
  actorName: string;
  action: string;
}

export interface StudentProfileState {
  id: string;
  name: string;
  email: string;
  avatar: string;
  memberSince: string;
  interests: string;
  background: string;
  reminderEmails: boolean;
  highContrastReading: boolean;
  weeklyGoalHours: number;
}
