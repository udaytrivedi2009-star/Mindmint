import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AdminLayout } from '../../layouts/AdminLayout';
import { Modal } from '../../components/ui/Modal';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { useMindmint } from '../../context/MindmintContext';

export const QuizExamManagementPage: React.FC = () => {
  const { quizzes, courses, saveQuizQuestion, createQuiz } = useMindmint();
  const [selectedQuizId, setSelectedQuizId] = useState(quizzes[0]?.id ?? '');
  const selectedQuiz = quizzes.find((q) => q.id === selectedQuizId) ?? quizzes[0];

  const [selectedQuestionIdx, setSelectedQuestionIdx] = useState(3);
  const activeQuestion =
    selectedQuiz?.questions[selectedQuestionIdx] ?? selectedQuiz?.questions[0];

  const [prompt, setPrompt] = useState(activeQuestion?.prompt ?? '');
  const [optA, setOptA] = useState(activeQuestion?.options[0]?.label ?? '');
  const [optB, setOptB] = useState(activeQuestion?.options[1]?.label ?? '');
  const [optC, setOptC] = useState(activeQuestion?.options[2]?.label ?? '');
  const [optD, setOptD] = useState(activeQuestion?.options[3]?.label ?? '');
  const [correctId, setCorrectId] = useState(activeQuestion?.correctOptionId ?? 'c');

  const [createOpen, setCreateOpen] = useState(false);
  const [newQuizTitle, setNewQuizTitle] = useState('');
  const [newQuizCourseId, setNewQuizCourseId] = useState(courses[0]?.id ?? '');
  const [newQuizDuration, setNewQuizDuration] = useState(20);
  const [newQuizPassing, setNewQuizPassing] = useState(70);

  useEffect(() => {
    if (!activeQuestion) return;
    setPrompt(activeQuestion.prompt);
    setOptA(activeQuestion.options[0]?.label ?? '');
    setOptB(activeQuestion.options[1]?.label ?? '');
    setOptC(activeQuestion.options[2]?.label ?? '');
    setOptD(activeQuestion.options[3]?.label ?? '');
    setCorrectId(activeQuestion.correctOptionId);
  }, [activeQuestion?.id, selectedQuiz?.id]);

  const handleSaveQuestion = () => {
    if (!selectedQuiz || !activeQuestion) return;
    saveQuizQuestion(selectedQuiz.id, {
      ...activeQuestion,
      prompt: prompt.trim() || activeQuestion.prompt,
      options: [
        { id: 'a', label: optA },
        { id: 'b', label: optB },
        { id: 'c', label: optC },
        { id: 'd', label: optD },
      ],
      correctOptionId: correctId,
    });
  };

  return (
    <AdminLayout
      title="Quiz & Examination Builder"
      headerRight={
        <button
          type="button"
          onClick={() => setCreateOpen(true)}
          className="px-gutter-lg py-gutter-xs min-h-[40px] rounded bg-antique-brass-gold text-on-antique-brass-gold font-label text-label-lg hover:opacity-90"
        >
          + Create Assessment
        </button>
      }
    >
      <div className="p-gutter-lg lg:p-gutter-xl max-w-7xl w-full mx-auto flex flex-col gap-gutter-lg">
        {/* Assessment List */}
        <div className="bg-surface-container border border-outline-variant rounded-lg overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse tabular-nums">
              <thead className="bg-deep-library-green text-on-deep-library-green">
                <tr>
                  <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md">
                    Assessment Title
                  </th>
                  <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md">
                    Course
                  </th>
                  <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md">
                    Questions
                  </th>
                  <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md">
                    Duration
                  </th>
                  <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md">
                    Pass %
                  </th>
                  <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant font-body text-body-md">
                {quizzes.map((quiz) => {
                  const isSelected = quiz.id === selectedQuiz?.id;
                  return (
                    <tr
                      key={quiz.id}
                      onClick={() => {
                        setSelectedQuizId(quiz.id);
                        setSelectedQuestionIdx(0);
                      }}
                      className={`cursor-pointer transition-colors ${
                        isSelected ? 'bg-surface-container-low' : 'hover:bg-surface-container-low'
                      }`}
                    >
                      <td className="px-gutter-md py-gutter-sm font-semibold text-deep-library-green">
                        {quiz.title}
                      </td>
                      <td className="px-gutter-md py-gutter-sm">{quiz.courseTitle}</td>
                      <td className="px-gutter-md py-gutter-sm">{quiz.questions.length}</td>
                      <td className="px-gutter-md py-gutter-sm">{quiz.durationMinutes} min</td>
                      <td className="px-gutter-md py-gutter-sm">{quiz.passingScore}%</td>
                      <td className="px-gutter-md py-gutter-sm">
                        <StatusBadge
                          variant={quiz.status === 'Proctored Exam' ? 'error' : 'success'}
                        >
                          {quiz.status}
                        </StatusBadge>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Question Editor */}
        {selectedQuiz && activeQuestion && (
          <section className="bg-surface-container border border-antique-brass-gold rounded-lg p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-outline-variant pb-gutter-sm">
              <h2 className="font-headline text-headline-md text-deep-library-green">
                Question Bank Editor ({selectedQuiz.title} · Q{selectedQuestionIdx + 1})
              </h2>
              <div className="flex items-center gap-gutter-sm">
                <select
                  aria-label="Select question to edit"
                  value={selectedQuestionIdx}
                  onChange={(e) => setSelectedQuestionIdx(Number(e.target.value))}
                  className="min-h-[38px] px-3 rounded bg-surface-container-high border border-outline-variant font-label text-label-sm"
                >
                  {selectedQuiz.questions.map((q, idx) => (
                    <option key={q.id} value={idx}>
                      Question {idx + 1}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => {
                    const nextIdx = selectedQuiz.questions.length;
                    saveQuizQuestion(selectedQuiz.id, {
                      id: `q-${Date.now()}`,
                      prompt: `New Question ${nextIdx + 1}: Enter assessment prompt`,
                      options: [
                        { id: 'a', label: 'Option A' },
                        { id: 'b', label: 'Option B' },
                        { id: 'c', label: 'Option C' },
                        { id: 'd', label: 'Option D' },
                      ],
                      correctOptionId: 'a',
                      explanation: 'Provide explanation for learners after submission.',
                      reviewLessonLabel: 'Lesson 1.1',
                      points: 10,
                    });
                    setSelectedQuestionIdx(nextIdx);
                  }}
                  className="px-gutter-sm py-1.5 min-h-[38px] rounded bg-deep-library-green text-on-deep-library-green font-label text-label-sm hover:bg-surface-dark"
                >
                  + Add Question
                </button>
              </div>
            </div>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md text-deep-library-green">
                Question Prompt
              </span>
              <input
                type="text"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="min-h-[44px] px-gutter-md rounded bg-surface-container-high border border-outline-variant"
              />
            </label>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
              {(
                [
                  { id: 'a', label: 'Option A', value: optA, setter: setOptA },
                  { id: 'b', label: 'Option B', value: optB, setter: setOptB },
                  { id: 'c', label: 'Option C', value: optC, setter: setOptC },
                  { id: 'd', label: 'Option D', value: optD, setter: setOptD },
                ] as const
              ).map((opt) => {
                const isCorrect = correctId === opt.id;
                return (
                  <label key={opt.id} className="flex flex-col gap-1">
                    <span className="flex items-center justify-between font-label text-label-md">
                      <span className={isCorrect ? 'text-deep-library-green' : 'text-muted'}>
                        {opt.label} {isCorrect ? '(Correct Answer ✓)' : ''}
                      </span>
                      <button
                        type="button"
                        onClick={() => setCorrectId(opt.id)}
                        className="font-label text-label-sm text-deep-library-green hover:underline"
                      >
                        {isCorrect ? 'Selected' : 'Set Correct'}
                      </button>
                    </span>
                    <input
                      type="text"
                      value={opt.value}
                      onChange={(e) => opt.setter(e.target.value)}
                      className={`min-h-[40px] px-gutter-md rounded bg-surface-container-high ${
                        isCorrect
                          ? 'border-2 border-deep-library-green'
                          : 'border border-outline-variant'
                      }`}
                    />
                  </label>
                );
              })}
            </div>

            <div className="flex flex-wrap justify-end gap-gutter-sm pt-gutter-sm">
              <Link
                to={`/student/quiz/${selectedQuiz.id}`}
                className="px-gutter-md py-gutter-sm min-h-[44px] inline-flex items-center rounded border border-outline-variant text-deep-library-green font-label text-label-lg hover:bg-surface-container-low"
              >
                Preview Assessment
              </Link>
              <button
                type="button"
                onClick={handleSaveQuestion}
                className="px-gutter-lg py-gutter-sm min-h-[44px] rounded bg-antique-brass-gold text-on-antique-brass-gold font-label text-label-lg hover:opacity-90"
              >
                Save Question
              </button>
            </div>
          </section>
        )}
      </div>

      <Modal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        title="Create New Assessment"
        maxWidthClass="max-w-md"
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!newQuizTitle.trim()) return;
            const c = courses.find((item) => item.id === newQuizCourseId) ?? courses[0];
            createQuiz({
              title: newQuizTitle.trim(),
              courseId: c.id,
              courseTitle: c.title,
              durationMinutes: newQuizDuration,
              passingScore: newQuizPassing,
              status: 'Published',
              dueDateLabel: 'DUE 24 DEC',
              questions: [
                {
                  id: `q-init-${Date.now()}`,
                  prompt: 'Sample conceptual checkpoint question for this assessment.',
                  options: [
                    { id: 'a', label: 'Option A' },
                    { id: 'b', label: 'Option B' },
                    { id: 'c', label: 'Option C' },
                    { id: 'd', label: 'Option D' },
                  ],
                  correctOptionId: 'a',
                  explanation: 'Edit this question in the Question Bank Editor.',
                  reviewLessonLabel: 'Lesson 1.1',
                  points: 100,
                },
              ],
            });
            setNewQuizTitle('');
            setCreateOpen(false);
          }}
          className="flex flex-col gap-gutter-md"
        >
          <label className="flex flex-col gap-1">
            <span className="font-label text-label-md text-deep-library-green">
              Assessment Title
            </span>
            <input
              type="text"
              required
              value={newQuizTitle}
              onChange={(e) => setNewQuizTitle(e.target.value)}
              placeholder="Chapter 5 Quiz: Authentication"
              className="min-h-[44px] px-gutter-md rounded bg-surface-container-high border border-outline-variant"
            />
          </label>
          <label className="flex flex-col gap-1">
            <span className="font-label text-label-md text-deep-library-green">Course</span>
            <select
              value={newQuizCourseId}
              onChange={(e) => setNewQuizCourseId(e.target.value)}
              className="min-h-[44px] px-gutter-md rounded bg-surface-container-high border border-outline-variant"
            >
              {courses.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.title}
                </option>
              ))}
            </select>
          </label>
          <div className="grid grid-cols-2 gap-gutter-md">
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md text-deep-library-green">
                Duration (min)
              </span>
              <input
                type="number"
                min={5}
                max={180}
                value={newQuizDuration}
                onChange={(e) => setNewQuizDuration(Number(e.target.value))}
                className="min-h-[44px] px-gutter-md rounded bg-surface-container-high border border-outline-variant"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md text-deep-library-green">
                Pass Score (%)
              </span>
              <input
                type="number"
                min={50}
                max={100}
                value={newQuizPassing}
                onChange={(e) => setNewQuizPassing(Number(e.target.value))}
                className="min-h-[44px] px-gutter-md rounded bg-surface-container-high border border-outline-variant"
              />
            </label>
          </div>
          <div className="flex justify-end gap-gutter-sm pt-2">
            <button
              type="button"
              onClick={() => setCreateOpen(false)}
              className="px-gutter-md py-gutter-xs min-h-[40px] rounded border border-outline-variant font-label text-label-md"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-gutter-lg py-gutter-xs min-h-[40px] rounded bg-antique-brass-gold text-on-antique-brass-gold font-label text-label-lg"
            >
              Create Assessment
            </button>
          </div>
        </form>
      </Modal>
    </AdminLayout>
  );
};
