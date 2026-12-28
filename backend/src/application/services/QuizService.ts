import { AppError } from '../errors/AppError';

import {
  Quiz,
  QuizAnswer,
  QuizAttempt,
} from '../../domain/entities/Quiz';

import {
  CreateQuizData,
  IQuizRepository,
} from '../../domain/repositories/IQuizRepository';

type StudentQuiz = Omit<Quiz, 'questions'> & {
  questions: Array<{
    id: string;
    question: string;
    options: Quiz['questions'][number]['options'];
    marks: number;
  }>;
};

export class QuizService {
  constructor(
    private readonly quizRepository: IQuizRepository
  ) {}

  // Create a quiz
  async createQuiz(
    instructorId: string,
    input: Omit<CreateQuizData, 'instructorId'>
  ): Promise<Quiz> {
    if (
      !input.title.trim() ||
      !input.courseId ||
      !input.lessonId ||
      input.questions.length === 0
    ) {
      throw new AppError(
        'Quiz title, course, lesson and questions are required.',
        400
      );
    }

    if (
      input.passingScore < 0 ||
      input.passingScore > 100
    ) {
      throw new AppError(
        'Passing score must be between 0 and 100.',
        400
      );
    }

    for (const question of input.questions) {
      if (!question.question.trim()) {
        throw new AppError(
          'Every question must have question text.',
          400
        );
      }

      if (question.options.length < 2) {
        throw new AppError(
          'Every question must have at least two options.',
          400
        );
      }

      const correctOptionExists = question.options.some(
        (option) => option.id === question.correctOptionId
      );

      if (!correctOptionExists) {
        throw new AppError(
          'Correct option must match one of the question options.',
          400
        );
      }

      if (question.marks <= 0) {
        throw new AppError(
          'Question marks must be greater than zero.',
          400
        );
      }
    }

    return this.quizRepository.create({
      ...input,
      instructorId,
      title: input.title.trim(),
      description: input.description.trim(),
    });
  }

  // Return quiz questions without correct answers
  async getQuizForStudent(
    quizId: string
  ): Promise<StudentQuiz> {
    const quiz = await this.quizRepository.findById(quizId);

    if (!quiz) {
      throw new AppError('Quiz not found.', 404);
    }

    const safeQuestions = quiz.questions.map(
      ({ correctOptionId, ...question }) => question
    );

    return {
      ...quiz,
      questions: safeQuestions,
    };
  }

  // Submit answers and calculate the score
  async submitQuiz(
    studentId: string,
    quizId: string,
    answers: QuizAnswer[]
  ): Promise<QuizAttempt> {
    if (!studentId || !quizId) {
      throw new AppError(
        'Student ID and quiz ID are required.',
        400
      );
    }

    const quiz = await this.quizRepository.findById(quizId);

    if (!quiz) {
      throw new AppError('Quiz not found.', 404);
    }

    if (!Array.isArray(answers)) {
      throw new AppError('Answers must be an array.', 400);
    }

    const questionIds = quiz.questions.map(
      (question) => question.id
    );

    const submittedQuestionIds = answers.map(
      (answer) => answer.questionId
    );

    if (
      new Set(submittedQuestionIds).size !==
      submittedQuestionIds.length
    ) {
      throw new AppError(
        'Duplicate answers are not allowed.',
        400
      );
    }

    for (const answer of answers) {
      if (!questionIds.includes(answer.questionId)) {
        throw new AppError(
          'An answer refers to an invalid question.',
          400
        );
      }
    }

    let score = 0;

    const totalMarks = quiz.questions.reduce(
      (total, question) => total + question.marks,
      0
    );

    for (const question of quiz.questions) {
      const submittedAnswer = answers.find(
        (answer) => answer.questionId === question.id
      );

      if (
        submittedAnswer &&
        submittedAnswer.selectedOptionId ===
          question.correctOptionId
      ) {
        score += question.marks;
      }
    }

    const percentage =
      totalMarks === 0
        ? 0
        : Math.round((score / totalMarks) * 100);

    const passed = percentage >= quiz.passingScore;

    return this.quizRepository.createAttempt({
      quizId,
      studentId,
      answers,
      score,
      totalMarks,
      percentage,
      passed,
      submittedAt: new Date(),
    });
  }

  // Get a student's previous attempts
  async getStudentAttempts(
    studentId: string,
    quizId: string
  ): Promise<QuizAttempt[]> {
    const quiz = await this.quizRepository.findById(quizId);

    if (!quiz) {
      throw new AppError('Quiz not found.', 404);
    }

    return this.quizRepository.findAttemptsByStudent(
      studentId,
      quizId
    );
  }
}