import React from 'react';
import { Link } from 'react-router-dom';
import { Bar, BarChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { AdminLayout } from '../../layouts/AdminLayout';
import { StatCard } from '../../components/ui/StatCard';
import { useMindmint } from '../../context/MindmintContext';
import { MONTHLY_ENROLLMENT_TRENDS } from '../../data/mockData';

export const AdminDashboardPage: React.FC = () => {
  const { courses, students, certificates } = useMindmint();

  const publishedCount = courses.filter((c) => c.adminStatus === 'Published').length;
  const draftCount = courses.filter((c) => c.adminStatus === 'Draft').length;

  return (
    <AdminLayout
      title="Administrative Overview"
      headerRight={
        <div className="flex items-center gap-gutter-md">
          <Link
            to="/admin/courses"
            className="px-gutter-md py-gutter-xs min-h-[40px] inline-flex items-center rounded bg-antique-brass-gold text-on-antique-brass-gold font-label text-label-md hover:opacity-90"
          >
            + Create Course
          </Link>
          <div className="flex items-center gap-gutter-sm pl-gutter-sm border-l border-outline-variant">
            <img
              src="/assets/stitch-ccaa6d185b.jpg"
              alt="Dr. Meera Kulkarni"
              className="w-8 h-8 rounded-full object-cover border border-antique-brass-gold"
            />
            <div className="hidden sm:flex flex-col">
              <span className="font-label text-label-md text-deep-library-green leading-tight">
                Dr. Meera Kulkarni
              </span>
              <span className="font-body text-label-sm text-muted leading-tight">
                Academic Dean
              </span>
            </div>
          </div>
        </div>
      }
    >
      <div className="p-gutter-lg lg:p-gutter-xl max-w-7xl w-full mx-auto flex flex-col gap-gutter-xl">
        <div className="p-gutter-sm rounded bg-surface-container border border-outline-variant font-body text-body-sm text-muted">
          Demonstration Environment: All platform figures ({students.length} detailed sample records
          and {certificates.length} demo certificates) reflect local frontend simulation data.
        </div>

        {/* KPI Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-gutter-md">
          <StatCard label="Total Students" value="14,280" helper="+342 this month" />
          <StatCard label="Active Learners" value="9,840" helper="68.9% active ratio" />
          <StatCard
            label="Published Courses"
            value={62 + publishedCount}
            helper={`${draftCount} draft(s) pending`}
          />
          <StatCard label="Total Enrollments" value="38,912" helper="+12.4% YoY" />
          <StatCard
            label="Completion Rate"
            value="78.4%"
            helper="84.2% exam pass"
            variant="espresso"
          />
        </div>

        {/* Enrollment Trends + Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
          <section className="lg:col-span-7 bg-surface-container border border-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between border-b border-outline-variant pb-gutter-xs">
              <h2 className="font-headline text-headline-sm text-deep-library-green">
                Monthly Enrollment Trends
              </h2>
              <span className="font-label text-label-sm text-muted">Jul – Dec 2026</span>
            </div>
            <div className="h-52 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={MONTHLY_ENROLLMENT_TRENDS}
                  margin={{ top: 8, right: 8, left: -12, bottom: 0 }}
                >
                  <XAxis
                    dataKey="month"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#4C4733', fontSize: 12, fontFamily: 'DM Sans' }}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#4C4733', fontSize: 11, fontFamily: 'DM Sans' }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#FAF0D5',
                      border: '1px solid #C69B4B',
                      borderRadius: '6px',
                      color: '#161817',
                    }}
                  />
                  <Bar dataKey="enrollments" name="Enrollments" radius={[4, 4, 0, 0]} maxBarSize={36}>
                    {MONTHLY_ENROLLMENT_TRENDS.map((entry, idx) => (
                      <Cell
                        key={entry.month}
                        fill={idx === 4 ? '#C69B4B' : idx === 5 ? '#7A2638' : '#213C37'}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </section>

          <section className="lg:col-span-5 bg-surface-container border border-outline-variant rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-md">
            <div>
              <h2 className="font-headline text-headline-sm text-deep-library-green border-b border-outline-variant pb-gutter-xs mb-gutter-md">
                Recent Platform Activity
              </h2>
              <ul className="flex flex-col gap-gutter-sm font-body text-body-sm">
                <li className="flex justify-between gap-2 border-b border-outline-variant/60 pb-2">
                  <span>
                    <strong>Aarav Sharma</strong> passed Ch. 4 Quiz (90%)
                  </span>
                  <span className="text-muted shrink-0">12m ago</span>
                </li>
                <li className="flex justify-between gap-2 border-b border-outline-variant/60 pb-2">
                  <span>
                    <strong>Prof. Arvind Rao</strong> updated Lesson 4.3
                  </span>
                  <span className="text-muted shrink-0">1h ago</span>
                </li>
                <li className="flex justify-between gap-2 border-b border-outline-variant/60 pb-2">
                  <span>
                    <strong>Certificate #8842</strong> issued to Neha D.
                  </span>
                  <span className="text-muted shrink-0">3h ago</span>
                </li>
                <li className="flex justify-between gap-2">
                  <span>
                    <strong>New Student</strong> Rohan Mehta registered
                  </span>
                  <span className="text-muted shrink-0">5h ago</span>
                </li>
              </ul>
            </div>
            <div className="pt-gutter-xs flex flex-wrap gap-gutter-md">
              <Link
                to="/admin/students"
                className="font-label text-label-md text-deep-library-green hover:underline"
              >
                Manage Students →
              </Link>
              <Link
                to="/admin/analytics"
                className="font-label text-label-md text-muted-burgundy hover:underline"
              >
                View Analytics →
              </Link>
            </div>
          </section>
        </div>
      </div>
    </AdminLayout>
  );
};
