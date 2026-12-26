import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Clock, Flag } from 'lucide-react';
import { ConfirmationDialog } from '../../components/ui/ConfirmationDialog';
import { useMindmint } from '../../context/MindmintContext';

export const QuizExaminationPage: React.FC = () => {
  const { quizId } = useParams();
  const navigate = useNavigate();
  const { quizzes, submitQuizAttempt } = useMindmint();

  const activeQuiz =
    quizzes.find((q) => q.id === quizId) ??
    quizzes.find((q) => q.id === 'quiz-ch4-express') ??
    quizzes[0];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [flaggedIds, setFlaggedIds] = useState<string[]>([]);
  const [secondsLeft, setSecondsLeft] = useState(activeQuiz.durationMinutes * 60);
  const [confirmOpen, setConfirmOpen] = useState(false);

  useEffect(() => {
    setCurrentIndex(0);
    setAnswers({});
    setFlaggedIds([]);
    setSecondsLeft(activeQuiz.durationMinutes * 60);
  }, [activeQuiz.id, activeQuiz.durationMinutes]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const currentQuestion = activeQuiz.questions[currentIndex];
  const totalQuestions = activeQuiz.questions.length;
  const answeredCount = activeQuiz.questions.filter((q) => Boolean(answers[q.id])).length;
  const unansweredNumbers = activeQuiz.questions
    .map((q, idx) => (!answers[q.id] ? idx + 1 : null))
    .filter((n): n is number => n !== null);
  const progressPercent = Math.round((answeredCount / Math.max(1, totalQuestions)) * 100);
  const isFlagged = currentQuestion ? flaggedIds.includes(currentQuestion.id) : false;

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const rem = secs % 60;
    return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  };

  const toggleFlag = (qId: string) => {
    setFlaggedIds((prev) =>
      prev.includes(qId) ? prev.filter((id) => id !== qId) : [...prev, qId]
    );
  };

  const handleConfirmSubmit = () => {
    const elapsed = activeQuiz.durationMinutes * 60 - secondsLeft;
    submitQuizAttempt(activeQuiz.id, answers, flaggedIds, Math.max(45, elapsed));
    navigate('/student/quiz-results');
  };

  return (
    <div className="bg-warm-parchment text-ink-charcoal font-body min-h-screen flex flex-col">
      <a href="#main-content" className="skip-link">
        Skip to examination question
      </a>
      {/* Exam Header */}
      <header className="bg-deep-library-green text-on-deep-library-green border-b-2 border-antique-brass-gold min-h-[72px] px-gutter-md lg:px-gutter-lg py-2 flex flex-wrap items-center justify-between gap-gutter-md sticky top-0 z-20">
        <div className="flex items-center gap-gutter-md min-w-0">
          <Link
            to="/student/dashboard"
            className="font-label text-label-md text-warm-parchment hover:underline shrink-0"
          >
            ← Exit Exam
          </Link>
          <span className="text-warm-parchment/40 hidden sm:inline">|</span>
          <div className="min-w-0">
            <h1 className="font-headline text-title-md text-warm-parchment truncate">
              {activeQuiz.title}
            </h1>
            <p className="font-body text-body-sm text-warm-parchment/75 truncate">
              {activeQuiz.courseTitle} · Passing Score: {activeQuiz.passingScore}%
            </p>
          </div>
        </div>

        <div className="flex items-center gap-gutter-sm md:gap-gutter-md">
          {quizzes.length > 1 && (
            <select
              aria-label="Select examination"
              value={activeQuiz.id}
              onChange={(e) => navigate(`/student/quiz/${e.target.value}`)}
              className="hidden md:block min-h-[38px] px-3 rounded bg-surface-dark text-warm-parchment border border-antique-brass-gold/50 font-label text-label-sm"
            >
              {quizzes.map((q) => (
                <option key={q.id} value={q.id}>
                  {q.title}
                </option>
              ))}
            </select>
          )}
          <div
            className={`px-gutter-md py-1.5 rounded border font-mono text-mono-sm tabular-nums flex items-center gap-1.5 ${
              secondsLeft <= 120
                ? 'bg-muted-burgundy text-on-muted-burgundy border-antique-brass-gold animate-pulse'
                : 'bg-muted-burgundy text-on-muted-burgundy border-antique-brass-gold/60'
            }`}
            aria-label={`Time remaining ${formatTime(secondsLeft)}`}
          >
            <Clock className="w-4 h-4" />
            <span>{formatTime(secondsLeft)}</span>
          </div>
          <button
            type="button"
            onClick={() => setConfirmOpen(true)}
            className="px-gutter-lg py-gutter-sm min-h-[40px] rounded bg-antique-brass-gold text-on-antique-brass-gold font-label text-label-lg hover:opacity-90"
          >
            Submit Quiz
          </button>
        </div>
      </header>

      {quizzes.length > 1 && (
        <div className="md:hidden bg-surface-container border-b border-outline-variant px-gutter-md py-2 flex items-center justify-between gap-2">
          <label htmlFor="mobile-quiz-select" className="font-label text-label-sm text-muted">
            Switch Assessment:
          </label>
          <select
            id="mobile-quiz-select"
            value={activeQuiz.id}
            onChange={(e) => navigate(`/student/quiz/${e.target.value}`)}
            className="min-h-[38px] px-3 rounded bg-surface-container-high text-ink-charcoal border border-outline-variant font-label text-label-sm flex-1 max-w-xs"
          >
            {quizzes.map((q) => (
              <option key={q.id} value={q.id}>
                {q.title}
              </option>
            ))}
          </select>
        </div>
      )}

      {secondsLeft === 0 && (
        <div
          role="alert"
          className="bg-muted-burgundy text-on-muted-burgundy px-gutter-lg py-2 text-center font-label text-label-md border-b border-antique-brass-gold"
        >
          Allocated examination time has elapsed. Please review your answers and submit when ready.
        </div>
      )}

      <main
        id="main-content"
        className="flex-1 max-w-6xl w-full mx-auto p-gutter-md lg:p-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl"
      >
        {/* Question Card */}
        {currentQuestion && (
          <section className="lg:col-span-8 bg-surface-container border border-antique-brass-gold/60 rounded-lg p-gutter-lg md:p-gutter-xl shadow-sm flex flex-col justify-between gap-gutter-lg">
            <div>
              <div className="flex items-center justify-between border-b border-outline-variant pb-gutter-md mb-gutter-lg gap-2">
                <span className="font-label text-label-md text-muted-burgundy uppercase tracking-wider tabular-nums">
                  Question {currentIndex + 1} of {totalQuestions}
                </span>
                <button
                  type="button"
                  onClick={() => toggleFlag(currentQuestion.id)}
                  aria-pressed={isFlagged}
                  className={`inline-flex items-center gap-1 px-gutter-sm py-1 rounded border font-label text-label-sm transition-colors ${
                    isFlagged
                      ? 'bg-muted-burgundy text-on-muted-burgundy border-muted-burgundy'
                      : 'border-muted-burgundy text-muted-burgundy hover:bg-muted-burgundy/10'
                  }`}
                >
                  <Flag className="w-3.5 h-3.5" />
                  <span>{isFlagged ? 'Marked for Review' : 'Mark for Review'}</span>
                </button>
              </div>

              <h2 className="font-headline text-headline-md text-deep-library-green mb-gutter-lg">
                {currentQuestion.prompt}
              </h2>

              <fieldset className="flex flex-col gap-gutter-md">
                <legend className="sr-only">Select one answer</legend>
                {currentQuestion.options.map((opt) => {
                  const selected = answers[currentQuestion.id] === opt.id;
                  return (
                    <label
                      key={opt.id}
                      className={`flex items-center gap-gutter-md p-gutter-md rounded-lg border cursor-pointer transition-colors ${
                        selected
                          ? 'border-2 border-deep-library-green bg-surface-container-low'
                          : 'border-outline-variant bg-surface-container-high hover:border-antique-brass-gold'
                      }`}
                    >
                      <input
                        type="radio"
                        name={currentQuestion.id}
                        value={opt.id}
                        checked={selected}
                        onChange={() =>
                          setAnswers((prev) => ({
                            ...prev,
                            [currentQuestion.id]: opt.id,
                          }))
                        }
                        className="text-deep-library-green focus:ring-deep-library-green"
                      />
                      <span
                        className={`${
                          opt.isCode ? 'font-mono text-mono-sm' : 'font-body text-body-md'
                        } text-ink-charcoal ${selected ? 'font-semibold' : ''}`}
                      >
                        {opt.label}
                      </span>
                    </label>
                  );
                })}
              </fieldset>
            </div>

            <div className="pt-gutter-lg border-t border-outline-variant flex items-center justify-between gap-2">
              <button
                type="button"
                disabled={currentIndex === 0}
                onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-1 px-gutter-md py-gutter-sm min-h-[44px] rounded border border-outline-variant text-deep-library-green font-label text-label-lg disabled:opacity-40"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Previous Question</span>
              </button>

              {currentIndex < totalQuestions - 1 ? (
                <button
                  type="button"
                  onClick={() => setCurrentIndex((i) => Math.min(totalQuestions - 1, i + 1))}
                  className="inline-flex items-center gap-1 px-gutter-lg py-gutter-sm min-h-[44px] rounded bg-deep-library-green text-on-deep-library-green font-label text-label-lg hover:bg-surface-dark"
                >
                  <span>Next Question</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmOpen(true)}
                  className="inline-flex items-center gap-1 px-gutter-lg py-gutter-sm min-h-[44px] rounded bg-antique-brass-gold text-on-antique-brass-gold font-label text-label-lg hover:opacity-90"
                >
                  <span>Review &amp; Submit</span>
                </button>
              )}
            </div>
          </section>
        )}

        {/* Question Navigation Panel */}
        <aside className="lg:col-span-4 bg-surface-container border border-outline-variant rounded-lg p-gutter-lg h-fit flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-sm text-deep-library-green">
            Question Navigator
          </h2>
          <div className="w-full h-2 bg-outline-variant rounded-full overflow-hidden">
            <div
              className="h-full bg-antique-brass-gold transition-all"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <p className="font-body text-body-sm text-muted tabular-nums">
            {answeredCount} of {totalQuestions} answered · {flaggedIds.length} marked for review
          </p>

          <div className="grid grid-cols-5 gap-gutter-sm tabular-nums">
            {activeQuiz.questions.map((q, idx) => {
              const isCurrent = idx === currentIndex;
              const isAnswered = Boolean(answers[q.id]);
              const isMarked = flaggedIds.includes(q.id);

              let btnClass =
                'bg-surface-container-high border border-outline-variant text-ink-charcoal';
              if (isCurrent) {
                btnClass =
                  'bg-antique-brass-gold text-on-antique-brass-gold border-2 border-espresso-brown';
              } else if (isMarked) {
                btnClass = 'bg-muted-burgundy text-on-muted-burgundy';
              } else if (isAnswered) {
                btnClass = 'bg-deep-library-green text-on-deep-library-green';
              }

              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Question ${idx + 1}${isMarked ? ', marked for review' : ''}${isAnswered ? ', answered' : ''}`}
                  aria-current={isCurrent ? 'step' : undefined}
                  className={`h-10 rounded font-label text-label-md transition-colors ${btnClass}`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <div className="pt-gutter-sm border-t border-outline-variant flex flex-col gap-1 font-body text-body-sm text-muted tabular-nums">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-sm bg-deep-library-green inline-block" />
              <span>Answered ({answeredCount})</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-sm bg-muted-burgundy inline-block" />
              <span>Marked for Review ({flaggedIds.length})</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-sm border border-outline-variant bg-surface-container-high inline-block" />
              <span>Unanswered ({totalQuestions - answeredCount})</span>
            </div>
          </div>
        </aside>
      </main>

      <ConfirmationDialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={handleConfirmSubmit}
        title={`Submit ${activeQuiz.title}?`}
        description={
          unansweredNumbers.length > 0
            ? `You have ${unansweredNumbers.length} unanswered question(s) (Questions ${unansweredNumbers.join(', ')}). Submitting now will finalize and calculate your score.`
            : 'All questions have been answered. Submitting now will finalize and calculate your score.'
        }
        confirmLabel="Confirm & Submit"
        cancelLabel="Return to Quiz"
        destructive
      />
    </div>
  );
};
