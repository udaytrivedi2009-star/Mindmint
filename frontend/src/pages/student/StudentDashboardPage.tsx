import React from 'react';
import { Link } from 'react-router-dom';
import { Award } from 'lucide-react';
import { Bar, BarChart, Cell, ResponsiveContainer, Tooltip, XAxis } from 'recharts';
import { StudentLayout } from '../../layouts/StudentLayout';
import { TickProgressBar } from '../../components/ui/TickProgressBar';
import { useMindmint } from '../../context/MindmintContext';
import { WEEKLY_STUDY_DATA } from '../../data/mockData';

export const StudentDashboardPage: React.FC = () => {
  const { courses, studentProfile, certificates } = useMindmint();

  const activeCourse =
    courses.find((c) => c.id === 'full-stack-web-dev') ??
    courses.find((c) => c.enrollmentStatus === 'enrolled') ??
    courses[0];

  const activeLesson = activeCourse.chapters
    .flatMap((ch) => ch.lessons)
    .find((l) => l.id === activeCourse.currentLessonId);

  const shelfCourses = courses
    .filter((c) => c.enrollmentStatus === 'enrolled' || c.enrollmentStatus === 'completed')
    .slice(0, 4);

  const earnedCert = certificates.find(
    (c) => c.studentName === studentProfile.name || c.studentId === studentProfile.id
  );

  const totalLessonsRead = courses.reduce((sum, c) => sum + c.completedLessons, 0);
  const totalLessonsAvailable = courses
    .filter((c) => c.enrollmentStatus === 'enrolled' || c.enrollmentStatus === 'completed')
    .reduce((sum, c) => sum + c.totalLessons, 0);

  return (
    <StudentLayout showSearch mainVariant="green">
      <div className="p-gutter-lg lg:p-gutter-xl">
        <div className="max-w-7xl mx-auto flex flex-col gap-gutter-lg">
          {/* Welcome Header */}
          <div className="flex flex-wrap items-baseline justify-between gap-gutter-sm">
            <h1 className="font-headline text-headline-lg text-warm-parchment">
              Good evening,{' '}
              <span className="italic text-antique-brass-gold">
                {studentProfile.name.split(' ')[0]}
              </span>
            </h1>
            <p className="font-body text-body-md text-warm-parchment/80 italic tabular-nums">
              Friday, 18 December 2026 · 6 h 40 m read this week
            </p>
          </div>

          {/* Top Hero Row: Currently Reading + Borrower's Card */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
            <section className="lg:col-span-7 bg-espresso-brown text-on-espresso-brown rounded-lg border border-antique-brass-gold/60 p-gutter-lg shadow-md flex flex-col sm:flex-row gap-gutter-lg items-center">
              <div className="w-40 shrink-0 bg-muted-burgundy rounded border-2 border-antique-brass-gold/70 p-gutter-md shadow-lg flex flex-col justify-between aspect-[3/4]">
                <div className="border-b border-antique-brass-gold/40 pb-gutter-xs">
                  <span className="font-label text-label-sm text-warm-parchment uppercase tracking-wider">
                    {activeCourse.volumeCode}
                  </span>
                </div>
                <div className="text-center my-auto">
                  <p className="font-headline text-headline-sm text-warm-parchment leading-snug">
                    Express &amp; REST APIs
                  </p>
                  <p className="font-body text-body-sm text-warm-parchment/80 italic mt-gutter-xs">
                    {activeCourse.shortSpineTitle}
                  </p>
                </div>
                <div className="border-t border-antique-brass-gold/40 pt-gutter-xs text-center">
                  <span className="font-label text-label-sm text-warm-parchment">
                    MINDMINT PRESS
                  </span>
                </div>
              </div>

              <div className="flex-1 flex flex-col gap-gutter-sm w-full">
                <span className="font-label text-label-sm text-antique-brass-gold uppercase tracking-widest">
                  Currently Reading
                </span>
                <h2 className="font-headline text-headline-md text-warm-parchment">
                  {activeLesson
                    ? `${activeLesson.chapterTitle.split(':')[0]} · Lesson ${activeLesson.number}`
                    : 'Chapter 4 · Lesson 4.3'}
                  <br />
                  {activeLesson ? activeLesson.title : 'Middleware and Error Handling'}
                </h2>
                <p className="font-body text-body-md text-warm-parchment/80">
                  You are on page {activeCourse.completedLessons} of {activeCourse.totalLessons}.
                  About 18 minutes until the next chapter break.
                </p>

                <TickProgressBar
                  completed={activeCourse.completedLessons}
                  total={activeCourse.totalLessons}
                  percent={activeCourse.progress}
                />

                <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-xs">
                  <Link
                    to={`/student/lessons/${activeCourse.currentLessonId}`}
                    className="inline-flex items-center justify-center px-gutter-lg py-gutter-sm min-h-[44px] rounded bg-antique-brass-gold text-on-antique-brass-gold font-label text-label-lg hover:opacity-90 transition-opacity"
                  >
                    Continue Reading
                  </Link>
                  <Link
                    to={`/student/courses/${activeCourse.id}`}
                    className="inline-flex items-center justify-center px-gutter-md py-gutter-sm min-h-[44px] rounded border border-antique-brass-gold/50 text-warm-parchment hover:bg-surface-dark font-label text-label-lg"
                  >
                    View Syllabus
                  </Link>
                </div>
              </div>
            </section>

            {/* Borrower's Card */}
            <section className="lg:col-span-5 bg-warm-parchment text-ink-charcoal rounded-lg border-2 border-antique-brass-gold p-gutter-lg shadow-md flex flex-col justify-between">
              <div>
                <div className="border-b-2 border-deep-library-green pb-gutter-xs mb-gutter-md flex items-center justify-between">
                  <h2 className="font-headline text-headline-sm text-deep-library-green tracking-wide uppercase">
                    Borrower&apos;s Card
                  </h2>
                  <span className="font-mono text-mono-sm text-muted">{studentProfile.id}</span>
                </div>
                <dl className="flex flex-col gap-gutter-sm tabular-nums">
                  <div className="flex items-baseline justify-between border-b border-outline-variant pb-1">
                    <dt className="font-label text-label-md text-muted uppercase">Borrower</dt>
                    <dd className="font-headline text-title-md text-deep-library-green italic">
                      {studentProfile.name}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between border-b border-outline-variant pb-1">
                    <dt className="font-label text-label-md text-muted uppercase">
                      Active Courses
                    </dt>
                    <dd className="font-body text-body-md font-semibold text-ink-charcoal">
                      {shelfCourses.length}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between border-b border-outline-variant pb-1">
                    <dt className="font-label text-label-md text-muted uppercase">Lessons Read</dt>
                    <dd className="font-body text-body-md font-semibold text-ink-charcoal">
                      {totalLessonsRead} / {totalLessonsAvailable}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between border-b border-outline-variant pb-1">
                    <dt className="font-label text-label-md text-muted uppercase">Quiz Average</dt>
                    <dd className="font-body text-body-md font-semibold text-ink-charcoal">86%</dd>
                  </div>
                  <div className="flex items-baseline justify-between border-b border-outline-variant pb-1">
                    <dt className="font-label text-label-md text-muted uppercase">Study Streak</dt>
                    <dd className="font-body text-body-md font-semibold text-muted-burgundy">
                      6 days
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between border-b border-outline-variant pb-1">
                    <dt className="font-label text-label-md text-muted uppercase">Certificates</dt>
                    <dd className="font-body text-body-md font-semibold text-ink-charcoal">
                      {earnedCert ? 1 : 0}
                    </dd>
                  </div>
                </dl>
              </div>
              <div className="mt-gutter-md flex items-center justify-between">
                <Link
                  to="/student/progress"
                  className="font-label text-label-md text-deep-library-green hover:underline"
                >
                  Full Progress Ledger →
                </Link>
                <span className="px-gutter-md py-1 border-2 border-deep-library-green text-deep-library-green font-mono text-mono-sm uppercase tracking-widest -rotate-3">
                  MEMBER
                </span>
              </div>
            </section>
          </div>

          {/* My Shelf (Espresso Brown Bookshelf) */}
          <section className="bg-espresso-brown text-on-espresso-brown rounded-lg border border-antique-brass-gold/60 p-gutter-lg shadow-md">
            <div className="flex items-center justify-between mb-gutter-lg">
              <h2 className="font-headline text-headline-md text-warm-parchment">My Shelf</h2>
              <Link
                to="/student/my-shelf"
                className="font-body text-body-md italic text-antique-brass-gold hover:underline"
              >
                Open full bookshelf →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg border-b-8 border-antique-brass-gold/50 pb-gutter-md">
              {shelfCourses.map((course, idx) => {
                const spineHeight =
                  idx === 0 ? 'h-44' : idx === 1 ? 'h-40' : idx === 2 ? 'h-48' : 'h-36';
                const spineColors =
                  course.spineVariant === 'burgundy'
                    ? 'bg-muted-burgundy border border-antique-brass-gold text-warm-parchment'
                    : course.spineVariant === 'gold'
                      ? 'bg-antique-brass-gold border border-espresso-brown text-ink-charcoal'
                      : course.enrollmentStatus === 'completed'
                        ? 'bg-deep-library-green border-2 border-antique-brass-gold text-antique-brass-gold'
                        : 'bg-deep-library-green border border-antique-brass-gold text-warm-parchment';

                return (
                  <Link
                    key={course.id}
                    to={
                      course.enrollmentStatus === 'completed'
                        ? '/student/certificates'
                        : `/student/courses/${course.id}`
                    }
                    className="flex items-end gap-gutter-md group"
                  >
                    <div
                      className={`w-12 ${spineHeight} ${spineColors} rounded-sm flex items-center justify-center p-1 shadow-md group-hover:-translate-y-1 transition-transform shrink-0`}
                    >
                      <span className="font-headline text-label-sm [writing-mode:vertical-rl] rotate-180 truncate">
                        {course.shortSpineTitle}
                      </span>
                    </div>
                    <div className="flex-1 flex flex-col gap-1 pb-1 min-w-0">
                      <h3 className="font-headline text-title-md text-warm-parchment group-hover:text-antique-brass-gold leading-snug">
                        {course.title}
                      </h3>
                      <p className="font-body text-body-sm text-warm-parchment/75 tabular-nums">
                        {course.enrollmentStatus === 'completed'
                          ? `Finished · ${course.completedLessons} of ${course.totalLessons} lessons`
                          : `${course.completedLessons} of ${course.totalLessons} lessons`}
                      </p>
                      <div className="w-full h-1.5 bg-warm-parchment/20 rounded-full overflow-hidden mt-1">
                        <div
                          className="h-full bg-antique-brass-gold"
                          style={{ width: `${course.progress}%` }}
                        />
                      </div>
                      <span className="font-label text-label-sm text-antique-brass-gold tabular-nums">
                        {course.progress}% read
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>

          {/* Bottom 3-Column Row: Due Slips, Weekly Activity, Certificate Preview */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-stretch">
            <section className="bg-warm-parchment text-ink-charcoal rounded-lg border-2 border-antique-brass-gold/70 p-gutter-lg flex flex-col justify-between gap-gutter-md">
              <div>
                <div className="flex items-baseline justify-between border-b border-outline-variant pb-gutter-xs mb-gutter-md">
                  <h2 className="font-headline text-headline-sm text-deep-library-green">
                    Due Slips
                  </h2>
                  <span className="font-body text-body-sm italic text-muted">
                    exams &amp; quizzes
                  </span>
                </div>
                <ul className="flex flex-col gap-gutter-md">
                  <li className="flex items-center justify-between gap-gutter-sm border-b border-outline-variant/60 pb-gutter-sm">
                    <div>
                      <Link
                        to="/student/quiz"
                        className="font-label text-label-lg text-deep-library-green hover:underline"
                      >
                        Chapter 4 Quiz
                      </Link>
                      <p className="font-body text-body-sm text-muted">
                        Full-Stack Web Dev · 10 questions
                      </p>
                    </div>
                    <span className="px-2 py-0.5 border border-muted-burgundy text-muted-burgundy font-mono text-mono-sm -rotate-2 shrink-0">
                      DUE 14 DEC
                    </span>
                  </li>
                  <li className="flex items-center justify-between gap-gutter-sm border-b border-outline-variant/60 pb-gutter-sm">
                    <div>
                      <Link
                        to="/student/quiz/quiz-dsa-final"
                        className="font-label text-label-lg text-deep-library-green hover:underline"
                      >
                        Algorithm Final Exam
                      </Link>
                      <p className="font-body text-body-sm text-muted">
                        Data Structures · 4 questions
                      </p>
                    </div>
                    <span className="px-2 py-0.5 border border-deep-library-green text-deep-library-green font-mono text-mono-sm rotate-1 shrink-0">
                      DUE 16 DEC
                    </span>
                  </li>
                  <li className="flex items-center justify-between gap-gutter-sm">
                    <div>
                      <Link
                        to="/student/lessons/lesson-4-3"
                        className="font-label text-label-lg text-deep-library-green hover:underline"
                      >
                        Live Q&amp;A with Prof. Rao
                      </Link>
                      <p className="font-body text-body-sm text-muted">Thursday · 6:30 PM</p>
                    </div>
                    <span className="px-2 py-0.5 border border-outline text-ink-charcoal font-mono text-mono-sm shrink-0">
                      17 DEC
                    </span>
                  </li>
                </ul>
              </div>
              <Link
                to="/student/quiz"
                className="font-label text-label-md text-muted-burgundy hover:underline"
              >
                Open Examination Desk →
              </Link>
            </section>

            <section className="bg-warm-parchment text-ink-charcoal rounded-lg border-2 border-antique-brass-gold/70 p-gutter-lg flex flex-col justify-between gap-gutter-md">
              <div className="flex items-baseline justify-between border-b border-outline-variant pb-gutter-xs">
                <h2 className="font-headline text-headline-sm text-deep-library-green">
                  Reading This Week
                </h2>
                <span className="font-body text-body-sm italic text-muted tabular-nums">
                  6 h 40 m
                </span>
              </div>
              <div className="h-40 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={WEEKLY_STUDY_DATA} margin={{ top: 8, right: 4, left: 4, bottom: 0 }}>
                    <XAxis
                      dataKey="day"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: '#4C4733', fontSize: 11, fontFamily: 'DM Sans' }}
                    />
                    <Tooltip
                      cursor={{ fill: 'rgba(198, 155, 75, 0.14)' }}
                      contentStyle={{
                        backgroundColor: '#FAF0D5',
                        border: '1px solid #C69B4B',
                        borderRadius: '6px',
                        fontSize: '12px',
                        color: '#161817',
                      }}
                      formatter={(val: number) => [`${val} mins`, 'Study Time']}
                    />
                    <Bar dataKey="minutes" radius={[4, 4, 0, 0]} maxBarSize={26}>
                      {WEEKLY_STUDY_DATA.map((entry) => (
                        <Cell
                          key={entry.day}
                          fill={entry.highlight ? '#7A2638' : '#C69B4B'}
                          stroke="#3F2317"
                          strokeWidth={1}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <Link
                to="/student/progress"
                className="font-label text-label-md text-deep-library-green hover:underline"
              >
                View Analytics &amp; Goals →
              </Link>
            </section>

            <section className="bg-warm-parchment text-ink-charcoal rounded-lg border-4 border-antique-brass-gold p-gutter-lg flex flex-col justify-between items-center text-center">
              <div className="border border-antique-brass-gold/50 w-full h-full p-gutter-md rounded flex flex-col items-center justify-between gap-gutter-sm">
                <span className="font-label text-label-sm text-muted uppercase tracking-widest">
                  Certificate of Completion
                </span>
                <div>
                  <h2 className="font-headline text-headline-md text-deep-library-green">
                    {earnedCert?.courseTitle ?? 'UI/UX Design Fundamentals'}
                  </h2>
                  <p className="font-body text-body-sm text-muted italic mt-gutter-xs">
                    Awarded to {studentProfile.name} · {earnedCert?.issuedDate ?? '28 Nov 2026'}
                  </p>
                </div>
                <div className="w-10 h-10 rounded-full bg-antique-brass-gold border-2 border-espresso-brown/40 flex items-center justify-center text-on-antique-brass-gold shadow-sm">
                  <Award className="w-5 h-5" />
                </div>
                <Link
                  to="/student/certificates"
                  className="font-label text-label-md text-deep-library-green hover:underline"
                >
                  Open Certificate Gallery →
                </Link>
              </div>
            </section>
          </div>
        </div>
      </div>
    </StudentLayout>
  );
};
