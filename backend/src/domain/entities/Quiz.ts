export interface QuizOption {
  id: string;
  text: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: QuizOption[];
  correctOptionId: string;
  marks: number;
}

export interface Quiz {
  id: string;
  courseId: string;
  lessonId: string;
  instructorId: string;
  title: string;
  description: string;
  questions: QuizQuestion[];
  passingScore: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface QuizAnswer {
  questionId: string;
  selectedOptionId: string;
}

export interface QuizAttempt {
  id: string;
  quizId: string;
  studentId: string;
  answers: QuizAnswer[];
  score: number;
  totalMarks: number;
  percentage: number;
  passed: boolean;
  submittedAt: Date;
}