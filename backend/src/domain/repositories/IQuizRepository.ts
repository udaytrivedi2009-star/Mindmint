import { Quiz, QuizAttempt } from '../entities/Quiz';

export interface CreateQuizData {
  courseId: string;
  lessonId: string;
  instructorId: string;
  title: string;
  description: string;
  questions: Quiz['questions'];
  passingScore: number;
}

export interface IQuizRepository {
  create(data: CreateQuizData): Promise<Quiz>;

  findById(quizId: string): Promise<Quiz | null>;

  findByLesson(lessonId: string): Promise<Quiz | null>;

  createAttempt(
    attempt: Omit<QuizAttempt, 'id'>
  ): Promise<QuizAttempt>;

  findAttemptsByStudent(
    studentId: string,
    quizId: string
  ): Promise<QuizAttempt[]>;
}