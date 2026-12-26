import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { Bookmark, BookOpen, CheckCircle2 } from 'lucide-react';
import { StudentLayout } from '../../layouts/StudentLayout';
import { Breadcrumbs } from '../../components/ui/Breadcrumbs';
import { useMindmint } from '../../context/MindmintContext';

export const CourseDetailsPage: React.FC = () => {
  const { courseId } = useParams();
  const { courses, quizzes, enrollCourse, toggleSaveCourseToShelf } = useMindmint();

  const course =
    courses.find((c) => c.id === courseId) ??
    courses.find((c) => c.id === 'full-stack-web-dev') ??
    courses[0];

  const matchingQuiz = quizzes.find((q) => q.courseId === course.id) ?? quizzes[0];
  const related = courses.filter((c) => c.id !== course.id).slice(0, 2);
  const isEnrolled =
    course.enrollmentStatus === 'enrolled' || course.enrollmentStatus === 'completed';
  const isSaved = course.enrollmentStatus === 'saved';

  return (
    <StudentLayout
      headerLeftSlot={
        <Breadcrumbs
          items={[
            { label: 'Catalogue', to: '/student/catalogue' },
            { label: course.title },
          ]}
        />
      }
    >
      <div className="p-gutter-lg lg:p-gutter-xl max-w-7xl w-full mx-auto flex flex-col gap-gutter-xl">
        {/* Hero Course Banner */}
        <section className="bg-espresso-brown text-on-espresso-brown rounded-lg border border-antique-brass-gold/60 p-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center shadow-md">
          <div className="lg:col-span-3 flex justify-center">
            {course.coverImage ? (
              <img
                src={course.coverImage}
                alt={`${course.title} cover`}
                className="w-48 h-64 object-cover rounded border-2 border-antique-brass-gold shadow-lg"
              />
            ) : (
              <div className="w-48 h-64 bg-deep-library-green rounded border-2 border-antique-brass-gold shadow-lg flex items-center justify-center p-4 text-center">
                <span className="font-headline text-headline-sm text-antique-brass-gold">
                  {course.title}
                </span>
              </div>
            )}
          </div>

          <div className="lg:col-span-9 flex flex-col gap-gutter-md">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <span className="px-2.5 py-0.5 rounded-sm bg-antique-brass-gold text-on-antique-brass-gold font-label text-label-sm">
                {course.category}
              </span>
              <span className="px-2.5 py-0.5 rounded-sm border border-antique-brass-gold/60 text-warm-parchment font-label text-label-sm">
                {course.difficulty}
              </span>
              <span className="font-body text-body-sm text-warm-parchment/80 tabular-nums">
                {course.durationHours} Hours · {course.totalLessons} Lessons ·{' '}
                {course.assessmentsCount} Assessments
              </span>
            </div>

            <h1 className="font-headline text-headline-lg text-warm-parchment">{course.title}</h1>
            <p className="font-body text-body-lg text-warm-parchment/85 max-w-prose">
              {course.description}
            </p>

            <div className="flex flex-wrap items-center gap-gutter-lg pt-gutter-xs">
              <div>
                <span className="font-label text-label-sm text-antique-brass-gold uppercase block">
                  Instructor
                </span>
                <span className="font-body text-body-md text-warm-parchment">
                  {course.instructor} · {course.department}
                </span>
              </div>
              <div>
                <span className="font-label text-label-sm text-antique-brass-gold uppercase block">
                  Your Progress
                </span>
                <span className="font-body text-body-md text-warm-parchment tabular-nums">
                  {course.completedLessons} of {course.totalLessons} lessons ({course.progress}%)
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
              {isEnrolled ? (
                <Link
                  to={`/student/lessons/${course.currentLessonId}`}
                  className="inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-sm min-h-[44px] rounded bg-antique-brass-gold text-on-antique-brass-gold font-label text-label-lg hover:opacity-90"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Continue Learning</span>
                </Link>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => enrollCourse(course.id)}
                    className="inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-sm min-h-[44px] rounded bg-antique-brass-gold text-on-antique-brass-gold font-label text-label-lg hover:opacity-90"
                  >
                    <BookOpen className="w-4 h-4" />
                    <span>Enroll &amp; Add to My Shelf</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleSaveCourseToShelf(course.id)}
                    className="inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-sm min-h-[44px] rounded border border-antique-brass-gold/70 text-warm-parchment font-label text-label-lg hover:bg-surface-dark"
                  >
                    <Bookmark className="w-4 h-4" fill={isSaved ? 'currentColor' : 'none'} />
                    <span>{isSaved ? 'Saved on Shelf' : 'Bookmark Volume'}</span>
                  </button>
                </>
              )}
              <Link
                to={`/student/quiz/${matchingQuiz.id}`}
                className="inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-sm min-h-[44px] rounded border border-antique-brass-gold text-warm-parchment font-label text-label-lg hover:bg-surface-dark"
              >
                <span>Take Course Quiz</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Editorial 2-Column Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          <div className="lg:col-span-8 flex flex-col gap-gutter-lg">
            <section className="bg-surface-container border border-outline-variant rounded-lg p-gutter-lg">
              <h2 className="font-headline text-headline-md text-deep-library-green mb-gutter-md">
                Learning Objectives
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm font-body text-body-md text-ink-charcoal">
                {course.objectives.map((obj) => (
                  <li key={obj} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-deep-library-green shrink-0 mt-1" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="bg-surface-container border border-outline-variant rounded-lg p-gutter-lg">
              <h2 className="font-headline text-headline-md text-deep-library-green mb-gutter-md">
                Course Syllabus ({course.chapters.length} Chapters)
              </h2>
              <div className="divide-y divide-outline-variant">
                {course.chapters.map((chapter) => (
                  <details
                    key={chapter.id}
                    className="py-gutter-sm"
                    open={chapter.status === 'In Progress'}
                  >
                    <summary className="font-label text-label-lg text-deep-library-green cursor-pointer flex items-center justify-between gap-2">
                      <span>
                        {chapter.title} ({chapter.lessonCount} lessons)
                      </span>
                      <span
                        className={`font-label text-label-sm shrink-0 ${
                          chapter.status === 'In Progress'
                            ? 'text-muted-burgundy'
                            : 'text-deep-library-green'
                        }`}
                      >
                        {chapter.status}
                      </span>
                    </summary>
                    <p className="font-body text-body-sm text-muted mt-2">{chapter.summary}</p>
                    {chapter.lessons.length > 0 && (
                      <ul className="mt-2 flex flex-col gap-1 pl-4 font-body text-body-sm text-ink-charcoal">
                        {chapter.lessons.map((lesson) => (
                          <li key={lesson.id}>
                            <Link
                              to={`/student/lessons/${lesson.id}`}
                              className={`hover:underline ${
                                lesson.id === course.currentLessonId
                                  ? 'font-semibold text-deep-library-green'
                                  : ''
                              }`}
                            >
                              {lesson.number} {lesson.title}{' '}
                              {lesson.completed
                                ? '✓'
                                : lesson.id === course.currentLessonId
                                  ? '→ (Current)'
                                  : ''}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </details>
                ))}
              </div>
            </section>
          </div>

          <aside className="lg:col-span-4 flex flex-col gap-gutter-lg">
            <section className="bg-surface-container border border-outline-variant rounded-lg p-gutter-lg">
              <h2 className="font-headline text-headline-sm text-deep-library-green mb-gutter-sm">
                Prerequisites
              </h2>
              <p className="font-body text-body-md text-ink-charcoal">{course.prerequisites}</p>
            </section>

            <section className="bg-surface-container border border-antique-brass-gold rounded-lg p-gutter-lg">
              <h2 className="font-headline text-headline-sm text-deep-library-green mb-gutter-sm">
                Completion Requirements
              </h2>
              <ul className="flex flex-col gap-gutter-xs font-body text-body-sm text-ink-charcoal">
                {course.completionRequirements.map((req) => (
                  <li key={req}>• {req}</li>
                ))}
              </ul>
            </section>

            <section className="bg-surface-container border border-outline-variant rounded-lg p-gutter-lg">
              <h2 className="font-headline text-headline-sm text-deep-library-green mb-gutter-sm">
                Related Volumes
              </h2>
              <div className="flex flex-col gap-gutter-sm">
                {related.map((rel) => (
                  <Link
                    key={rel.id}
                    to={`/student/courses/${rel.id}`}
                    className="p-gutter-sm rounded border border-outline-variant hover:border-antique-brass-gold transition-colors"
                  >
                    <p className="font-label text-label-lg text-deep-library-green">{rel.title}</p>
                    <p className="font-body text-body-sm text-muted">
                      {rel.instructor} · {rel.durationHours}h
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          </aside>
        </div>
      </div>
    </StudentLayout>
  );
};
