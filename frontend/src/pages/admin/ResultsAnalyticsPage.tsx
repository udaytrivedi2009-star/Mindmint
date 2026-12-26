import React, { useMemo, useState } from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { AdminLayout } from '../../layouts/AdminLayout';
import { EmptyState } from '../../components/ui/EmptyState';
import { StatCard } from '../../components/ui/StatCard';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { useMindmint } from '../../context/MindmintContext';
import { MONTHLY_ENROLLMENT_TRENDS } from '../../data/mockData';

export const ResultsAnalyticsPage: React.FC = () => {
  const { assessmentResults, notify } = useMindmint();
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortBy, setSortBy] = useState<'latest' | 'highest' | 'lowest'>('latest');

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    const list = assessmentResults.filter((row) => {
      const qMatch =
        !q ||
        row.studentName.toLowerCase().includes(q) ||
        row.assessment.toLowerCase().includes(q);
      const catMatch = categoryFilter === 'all' || row.courseCategory === categoryFilter;
      const statusMatch = statusFilter === 'all' || row.status === statusFilter;
      return qMatch && catMatch && statusMatch;
    });
    return [...list].sort((a, b) => {
      if (sortBy === 'highest') return b.score - a.score;
      if (sortBy === 'lowest') return a.score - b.score;
      return 0;
    });
  }, [assessmentResults, search, categoryFilter, statusFilter, sortBy]);

  const handleExportCsv = () => {
    const headers = ['Student', 'Assessment', 'Category', 'Score', 'Status', 'Submitted'];
    const lines = filtered.map((r) =>
      [r.studentName, r.assessment, r.courseCategory, `${r.score}%`, r.status, r.submittedAt]
        .map((cell) => `"${String(cell).replace(/"/g, '""')}"`)
        .join(',')
    );
    const csv = [headers.join(','), ...lines].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'mindmint-assessment-results-demo.csv';
    link.click();
    URL.revokeObjectURL(url);
    notify('Exported assessment results CSV report.');
  };

  return (
    <AdminLayout
      title="Results & Academic Analytics"
      headerRight={
        <button
          type="button"
          onClick={handleExportCsv}
          className="px-gutter-md py-gutter-xs min-h-[40px] rounded border border-outline-variant bg-surface-container-high font-label text-label-md text-deep-library-green hover:border-antique-brass-gold"
        >
          Export CSV Report
        </button>
      }
    >
      <div className="p-gutter-lg lg:p-gutter-xl max-w-7xl w-full mx-auto flex flex-col gap-gutter-lg">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
          <StatCard label="Platform Exam Average" value="84.2%" />
          <StatCard label="Overall Pass Rate" value="91.4%" />
          <StatCard
            label="Lowest Completion Course"
            value="Intro to Machine Learning (41%)"
            variant="burgundy"
          />
        </div>

        {/* Analytics Chart */}
        <section className="bg-surface-container border border-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-outline-variant pb-gutter-xs">
            <h2 className="font-headline text-headline-sm text-deep-library-green">
              Enrollments vs. Completions (Jul – Dec 2026)
            </h2>
            <span className="font-body text-body-sm text-muted">
              Academic cohort progression overview
            </span>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={MONTHLY_ENROLLMENT_TRENDS}
                margin={{ top: 10, right: 16, left: 0, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#CFC6AC" vertical={false} />
                <XAxis
                  dataKey="month"
                  tick={{ fill: '#4C4733', fontSize: 12, fontFamily: 'DM Sans' }}
                />
                <YAxis tick={{ fill: '#4C4733', fontSize: 11, fontFamily: 'DM Sans' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#FAF0D5',
                    border: '1px solid #C69B4B',
                    borderRadius: '8px',
                    color: '#161817',
                  }}
                />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="enrollments"
                  name="Enrollments"
                  stroke="#213C37"
                  fill="#213C37"
                  fillOpacity={0.18}
                  strokeWidth={2}
                />
                <Area
                  type="monotone"
                  dataKey="completions"
                  name="Completions"
                  stroke="#C69B4B"
                  fill="#C69B4B"
                  fillOpacity={0.28}
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-gutter-sm">
          <input
            type="search"
            aria-label="Search student or assessment"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search student or assessment..."
            className="min-h-[40px] w-full sm:w-64 px-gutter-md rounded bg-surface-container-high border border-outline-variant font-body text-body-sm"
          />
          <select
            aria-label="Filter results by category"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="min-h-[40px] px-gutter-md rounded bg-surface-container-high border border-outline-variant font-body text-body-sm"
          >
            <option value="all">All Subjects</option>
            <option value="Engineering">Software Engineering</option>
            <option value="CS">Computer Science</option>
            <option value="Design">Design Craft</option>
            <option value="AI">Artificial Intelligence</option>
          </select>
          <select
            aria-label="Filter results by status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="min-h-[40px] px-gutter-md rounded bg-surface-container-high border border-outline-variant font-body text-body-sm"
          >
            <option value="all">All Outcomes</option>
            <option value="Passed">Passed</option>
            <option value="Needs Review">Needs Review</option>
          </select>
          <select
            aria-label="Sort assessment results"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'latest' | 'highest' | 'lowest')}
            className="min-h-[40px] px-gutter-md rounded bg-surface-container-high border border-outline-variant font-body text-body-sm"
          >
            <option value="latest">Sort: Latest</option>
            <option value="highest">Sort: Highest Score</option>
            <option value="lowest">Sort: Lowest Score</option>
          </select>
        </div>

        {filtered.length > 0 ? (
          <div className="bg-surface-container border border-outline-variant rounded-lg overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse tabular-nums">
                <thead className="bg-deep-library-green text-on-deep-library-green">
                  <tr>
                    <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md">
                      Student
                    </th>
                    <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md">
                      Assessment
                    </th>
                    <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md">
                      Score
                    </th>
                    <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md">
                      Status
                    </th>
                    <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md">
                      Submitted
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant font-body text-body-md">
                  {filtered.map((row) => (
                    <tr key={row.id} className="hover:bg-surface-container-low">
                      <td className="px-gutter-md py-gutter-sm font-medium">{row.studentName}</td>
                      <td className="px-gutter-md py-gutter-sm">{row.assessment}</td>
                      <td className="px-gutter-md py-gutter-sm font-semibold">{row.score}%</td>
                      <td className="px-gutter-md py-gutter-sm">
                        <StatusBadge variant={row.status === 'Passed' ? 'success' : 'error'}>
                          {row.status}
                        </StatusBadge>
                      </td>
                      <td className="px-gutter-md py-gutter-sm text-muted">{row.submittedAt}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <EmptyState
            title="No Matching Assessment Records"
            description="Adjust your search query or filters to inspect cohort examination records."
            actionLabel="Reset Filters"
            onAction={() => {
              setSearch('');
              setCategoryFilter('all');
              setStatusFilter('all');
              setSortBy('latest');
            }}
          />
        )}
      </div>
    </AdminLayout>
  );
};
