import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, XCircle } from 'lucide-react';
import { useMindmint } from '../../context/MindmintContext';

export const QuizResultsPage: React.FC = () => {
  const { quizzes, courses, lastQuizResult } = useMindmint();

  const quiz =
    quizzes.find((q) => q.id === (lastQuizResult?.quizId ?? 'quiz-ch4-express')) ?? quizzes[0];
  const quizCourse = courses.find((c) => c.id === quiz.courseId);
  const continueLessonId =
    quiz.id === 'quiz-ch4-express' ? 'lesson-5-1' : quizCourse?.currentLessonId ?? 'lesson-4-3';

  // If navigated directly without submitting, render calculated sample demonstration attempt
  const isFallbackDemo = !lastQuizResult;
  const answers: Record<string, string> =
    lastQuizResult?.answers ??
    Object.fromEntries(
      quiz.questions.map((q, i) => [
        q.id,
        i === 7 ? q.options[3]?.id ?? 'd' : q.correctOptionId,
      ])
    );

  const correctCount =
    lastQuizResult?.correctCount ??
    quiz.questions.filter((q) => answers[q.id] === q.correctOptionId).length;
  const totalCount = lastQuizResult?.totalCount ?? quiz.questions.length;
  const scorePercent =
    lastQuizResult?.scorePercent ??
    (totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0);
  const passed = lastQuizResult?.passed ?? scorePercent >= quiz.passingScore;
  const elapsedSeconds = lastQuizResult?.elapsedSeconds ?? 678;

  const mins = Math.floor(elapsedSeconds / 60);
  const secs = elapsedSeconds % 60;

  return (
    <div className="bg-warm-parchment text-ink-charcoal font-body min-h-screen flex flex-col">
      <header className="bg-deep-library-green text-on-deep-library-green border-b border-antique-brass-gold/50 h-[68px] px-gutter-md lg:px-gutter-lg flex items-center justify-between gap-2">
        <Link
          to="/student/dashboard"
          className="font-label text-label-lg text-warm-parchment hover:underline"
        >
          ← Back to Student Dashboard
        </Link>
        <span className="font-headline text-title-md text-warm-parchment hidden sm:inline">
          {quiz.title} Results
        </span>
        <Link
          to={`/student/courses/${quiz.courseId}`}
          className="font-label text-label-md text-warm-parchment hover:text-antique-brass-gold"
        >
          Return to Course
        </Link>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-xl">
        {isFallbackDemo && (
          <div className="p-gutter-sm rounded bg-surface-container border border-antique-brass-gold font-body text-body-sm text-muted">
            Showing sample demonstration attempt results. Take the live quiz to calculate results
            from your own answers.
          </div>
        )}

        {/* Score Summary Card */}
        <section className="bg-espresso-brown text-on-espresso-brown rounded-lg border-2 border-antique-brass-gold p-gutter-xl shadow-md grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-center">
          <div className="md:col-span-4 text-center md:border-r border-antique-brass-gold/30 md:pr-gutter-lg tabular-nums">
            <span
              className={`inline-block px-3 py-1 rounded-sm border font-label text-label-sm uppercase tracking-wider mb-gutter-sm ${
                passed
                  ? 'bg-deep-library-green text-antique-brass-gold border-antique-brass-gold'
                  : 'bg-muted-burgundy text-on-muted-burgundy border-antique-brass-gold/60'
              }`}
            >
              {passed ? (scorePercent >= 85 ? 'Passed · Distinction' : 'Passed') : 'Needs Review'}
            </span>
            <p className="font-display text-display-lg text-antique-brass-gold">{scorePercent}%</p>
            <p className="font-body text-body-md text-warm-parchment/80">
              {correctCount} of {totalCount} Correct · Passing: {quiz.passingScore}%
            </p>
          </div>

          <div className="md:col-span-8 flex flex-col gap-gutter-md">
            <h1 className="font-headline text-headline-md text-warm-parchment">{quiz.title}</h1>
            <div className="grid grid-cols-3 gap-gutter-md tabular-nums">
              <div className="bg-surface-dark/60 p-gutter-sm rounded border border-antique-brass-gold/30">
                <span className="font-label text-label-sm text-warm-parchment/70 block">
                  Time Taken
                </span>
                <span className="font-headline text-headline-sm text-warm-parchment">
                  {mins}m {secs}s
                </span>
              </div>
              <div className="bg-surface-dark/60 p-gutter-sm rounded border border-antique-brass-gold/30">
                <span className="font-label text-label-sm text-warm-parchment/70 block">
                  Incorrect
                </span>
                <span className="font-headline text-headline-sm text-warm-parchment">
                  {totalCount - correctCount} Question{totalCount - correctCount === 1 ? '' : 's'}
                </span>
              </div>
              <div className="bg-surface-dark/60 p-gutter-sm rounded border border-antique-brass-gold/30">
                <span className="font-label text-label-sm text-warm-parchment/70 block">
                  Course Progress
                </span>
                <span className="font-headline text-headline-sm text-warm-parchment">
                  {passed ? '72% (+4%)' : '68%'}
                </span>
              </div>
            </div>
            <div className="flex flex-wrap gap-gutter-sm">
              <Link
                to={`/student/lessons/${continueLessonId}`}
                className="px-gutter-lg py-gutter-sm min-h-[44px] inline-flex items-center rounded bg-antique-brass-gold text-on-antique-brass-gold font-label text-label-lg hover:opacity-90"
              >
                {quiz.id === 'quiz-ch4-express' ? 'Continue to Chapter 5' : 'Continue Learning'}
              </Link>
              <Link
                to={`/student/quiz/${quiz.id}`}
                className="px-gutter-md py-gutter-sm min-h-[44px] inline-flex items-center rounded border border-antique-brass-gold/60 text-warm-parchment font-label text-label-lg hover:bg-surface-dark"
              >
                Retry Quiz
              </Link>
            </div>
          </div>
        </section>

        {/* Question-by-Question Review */}
        <section className="bg-surface-container border border-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-md text-deep-library-green border-b border-outline-variant pb-gutter-sm">
            Question-by-Question Review
          </h2>

          {quiz.questions.map((q, idx) => {
            const chosenId = answers[q.id];
            const chosenOpt = q.options.find((o) => o.id === chosenId);
            const correctOpt = q.options.find((o) => o.id === q.correctOptionId);
            const isCorrect = chosenId === q.correctOptionId;

            return (
              <article
                key={q.id}
                className={`p-gutter-md rounded bg-surface-container-high flex flex-col gap-gutter-xs border ${
                  isCorrect ? 'border-outline-variant' : 'border-2 border-muted-burgundy/60'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-label text-label-md ${
                      isCorrect ? 'text-deep-library-green' : 'text-muted-burgundy'
                    }`}
                  >
                    Question {idx + 1} ·{' '}
                    {isCorrect ? `Correct (+${q.points} pts)` : 'Needs Review (0 pts)'}
                  </span>
                  {isCorrect ? (
                    <CheckCircle2 className="w-5 h-5 text-deep-library-green shrink-0" />
                  ) : (
                    <XCircle className="w-5 h-5 text-muted-burgundy shrink-0" />
                  )}
                </div>

                <p className="font-body text-body-md font-medium text-ink-charcoal">{q.prompt}</p>

                {isCorrect ? (
                  <p className="font-body text-body-sm text-deep-library-green">
                    Your Answer:{' '}
                    <span className={chosenOpt?.isCode ? 'font-mono' : 'font-semibold'}>
                      {chosenOpt?.label}
                    </span>
                  </p>
                ) : (
                  <p className="font-body text-body-sm text-muted-burgundy">
                    Your Answer: {chosenOpt ? chosenOpt.label : 'Unanswered'} · Correct Answer:{' '}
                    <span className="font-semibold text-deep-library-green">
                      {correctOpt?.label}
                    </span>
                  </p>
                )}

                <p className="font-body text-body-sm text-muted">
                  {isCorrect ? 'Explanation' : 'Area for Improvement'}: {q.explanation} (Review:{' '}
                  {q.reviewLessonLabel})
                </p>
              </article>
            );
          })}
        </section>
      </main>
    </div>
  );
};
