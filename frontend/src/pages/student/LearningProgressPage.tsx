import React from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { StudentLayout } from '../../layouts/StudentLayout';
import { StatCard } from '../../components/ui/StatCard';
import { useMindmint } from '../../context/MindmintContext';
import { WEEKLY_STUDY_DATA } from '../../data/mockData';

export const LearningProgressPage: React.FC = () => {
  const { courses, certificates, studentProfile } = useMindmint();

  const enrolled = courses.filter(
    (c) => c.enrollmentStatus === 'enrolled' || c.enrollmentStatus === 'completed'
  );
  const completedLessons = enrolled.reduce((sum, c) => sum + c.completedLessons, 0);
  const totalLessons = enrolled.reduce((sum, c) => sum + c.totalLessons, 0);
  const completedCourses = enrolled.filter((c) => c.enrollmentStatus === 'completed').length;

  return (
    <StudentLayout
      headerTitle="Learning Progress & Analytics"
      headerRightSlot={
        <span className="font-label text-label-md text-muted tabular-nums">
          Autumn Semester 2026
        </span>
      }
    >
      <div className="p-gutter-lg lg:p-gutter-xl max-w-7xl w-full mx-auto flex flex-col gap-gutter-xl">
        {/* KPI Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-md">
          <StatCard label="Total Study Time" value="42h 15m" variant="gold-border" />
          <StatCard
            label="Lessons Completed"
            value={`${completedLessons} / ${totalLessons}`}
            variant="gold-border"
          />
          <StatCard
            label="Courses Completed"
            value={completedCourses || certificates.length}
            variant="gold-border"
          />
          <StatCard label="Active Streak" value="6 Days" variant="burgundy" />
        </div>

        {/* Breakdown & Focus Areas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
          <section className="lg:col-span-7 bg-surface-container border border-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between border-b border-outline-variant pb-gutter-xs">
              <h2 className="font-headline text-headline-sm text-deep-library-green">
                Course Completion Breakdown
              </h2>
              <span className="font-label text-label-sm text-muted tabular-nums">
                {enrolled.length} Enrolled Volumes
              </span>
            </div>

            <div className="flex flex-col gap-gutter-md tabular-nums">
              {enrolled.map((course) => (
                <div key={course.id}>
                  <div className="flex justify-between font-body text-body-md mb-1 gap-2">
                    <span>{course.title}</span>
                    <span
                      className={`font-semibold ${
                        course.progress === 100
                          ? 'text-deep-library-green'
                          : course.progress < 25
                            ? 'text-muted-burgundy'
                            : 'text-ink-charcoal'
                      }`}
                    >
                      {course.progress}%
                    </span>
                  </div>
                  <div className="h-3 bg-surface-container-low rounded-full overflow-hidden border border-outline-variant">
                    <div
                      className={`h-full ${
                        course.progress === 100
                          ? 'bg-deep-library-green'
                          : course.progress < 25
                            ? 'bg-muted-burgundy'
                            : 'bg-antique-brass-gold'
                      }`}
                      style={{ width: `${course.progress}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="lg:col-span-5 bg-surface-container border border-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-sm text-deep-library-green border-b border-outline-variant pb-gutter-xs">
              Strengths &amp; Focus Areas
            </h2>
            <div className="flex flex-col gap-gutter-sm">
              <div className="p-gutter-sm rounded bg-surface-container-high border border-deep-library-green/40">
                <span className="font-label text-label-sm text-deep-library-green uppercase">
                  Strongest Subject
                </span>
                <p className="font-body text-body-md font-semibold">
                  UI/UX &amp; REST API Architecture (92% quiz avg)
                </p>
              </div>
              <div className="p-gutter-sm rounded bg-surface-container-high border border-muted-burgundy/40">
                <span className="font-label text-label-sm text-muted-burgundy uppercase">
                  Needs Focus
                </span>
                <p className="font-body text-body-md font-semibold">
                  Graph Traversal &amp; HTTP Validation Codes
                </p>
              </div>
              <div className="p-gutter-sm rounded bg-surface-container-high border border-antique-brass-gold">
                <span className="font-label text-label-sm text-espresso-brown uppercase">
                  Weekly Goal
                </span>
                <p className="font-body text-body-md tabular-nums">
                  6h 40m / {studentProfile.weeklyGoalHours}h 00m target reached (
                  {Math.min(100, Math.round((6.67 / studentProfile.weeklyGoalHours) * 100))}%)
                </p>
              </div>
            </div>
          </section>
        </div>

        {/* Weekly Study Activity Recharts BarChart */}
        <section className="bg-surface-container border border-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-outline-variant pb-gutter-xs">
            <h2 className="font-headline text-headline-sm text-deep-library-green">
              Weekly Study Minutes
            </h2>
            <span className="font-body text-body-sm text-muted">
              Daily reading &amp; quiz preparation minutes
            </span>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={WEEKLY_STUDY_DATA} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#CFC6AC" vertical={false} />
                <XAxis
                  dataKey="day"
                  tick={{ fill: '#4C4733', fontSize: 12, fontFamily: 'DM Sans' }}
                />
                <YAxis
                  tick={{ fill: '#4C4733', fontSize: 12, fontFamily: 'DM Sans' }}
                  unit="m"
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#FAF0D5',
                    border: '1px solid #C69B4B',
                    borderRadius: '8px',
                    color: '#161817',
                  }}
                />
                <Legend />
                <Bar dataKey="minutes" name="Minutes Studied" radius={[6, 6, 0, 0]} maxBarSize={42}>
                  {WEEKLY_STUDY_DATA.map((entry) => (
                    <Cell
                      key={entry.day}
                      fill={entry.highlight ? '#7A2638' : '#213C37'}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>
    </StudentLayout>
  );
};
