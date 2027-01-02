import { ArrowRight, Plus } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { Button, Card, CardContent, CardHeader, CardTitle } from '../../components/ui';
import { AuthSessionCard } from '../../features/auth';
import { CourseListTable, useInstructorCourses } from '../../features/instructor';
import { ROUTES } from '../../routes/paths';

const MONTHLY_TRENDS = [
  { month: 'Jul', height: 'h-20', color: 'bg-deep-library-green' },
  { month: 'Aug', height: 'h-24', color: 'bg-deep-library-green' },
  { month: 'Sep', height: 'h-28', color: 'bg-deep-library-green' },
  { month: 'Oct', height: 'h-32', color: 'bg-deep-library-green' },
  { month: 'Nov', height: 'h-36', color: 'bg-antique-brass-gold' },
  { month: 'Dec', height: 'h-40', color: 'bg-muted-burgundy' },
] as const;

const RECENT_ACTIVITY = [
  { label: 'Aarav Sharma passed Ch. 4 Quiz (90%)', time: '12m ago' },
  { label: 'Prof. Arvind Rao updated Lesson 4.3', time: '1h ago' },
  { label: 'Certificate #8842 issued to Neha D.', time: '3h ago' },
  { label: 'New Student Rohan Mehta registered', time: '5h ago' },
] as const;

/**
 * Mindmint Instructor Administrative Overview (`/admin`) featuring KPI cards,
 * live instructor course list (`GET /api/courses/mine`), enrollment trends, and activity feed.
 */
export function InstructorDashboardPage() {
  const navigate = useNavigate();
  const {
    courses,
    isLoading,
    error,
    isPreviewData,
    refreshCourses,
    toggleCourseStatus,
    removeCourse,
  } = useInstructorCourses();

  const publishedCount = courses.filter((c) => c.status === 'Published').length;
  const draftCount = courses.filter((c) => c.status === 'Draft').length;
  const totalEnrollments = courses.reduce((sum, c) => sum + c.enrollmentsCount, 0);
  const totalLessons = courses.reduce((sum, c) => sum + c.lessonsCount, 0);

  return (
    <div className="space-y-8">
      {/* KPI Summary Strip */}
      <section aria-label="Instructor summary metrics" className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <Card variant="surface" padding="sm">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-charcoal-subtle">
            Total Volumes
          </p>
          <p className="mt-2 font-serif text-3xl font-semibold text-deep-library-green tabular-nums">
            {courses.length}
          </p>
          <p className="mt-1 text-xs text-ink-charcoal-muted">Owned curriculum books</p>
        </Card>

        <Card variant="surface" padding="sm">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-charcoal-subtle">
            Published Courses
          </p>
          <p className="mt-2 font-serif text-3xl font-semibold text-deep-library-green tabular-nums">
            {publishedCount}
          </p>
          <p className="mt-1 text-xs text-ink-charcoal-muted">{draftCount} drafts pending</p>
        </Card>

        <Card variant="surface" padding="sm">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-charcoal-subtle">
            Total Lessons
          </p>
          <p className="mt-2 font-serif text-3xl font-semibold text-deep-library-green tabular-nums">
            {totalLessons}
          </p>
          <p className="mt-1 text-xs text-ink-charcoal-muted">Structured chapters</p>
        </Card>

        <Card variant="surface" padding="sm">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-charcoal-subtle">
            Total Enrollments
          </p>
          <p className="mt-2 font-serif text-3xl font-semibold text-deep-library-green tabular-nums">
            {totalEnrollments.toLocaleString()}
          </p>
          <p className="mt-1 text-xs text-deep-library-green font-medium">+12.4% YoY</p>
        </Card>

        <Card variant="espresso" padding="sm">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-antique-brass-gold-light">
            Completion Rate
          </p>
          <p className="mt-2 font-serif text-3xl font-semibold text-surface-container tabular-nums">
            78.4%
          </p>
          <p className="mt-1 text-xs text-warm-parchment/80">84.2% exam pass</p>
        </Card>
      </section>

      {/* Instructor Course List */}
      <section aria-labelledby="instructor-courses-heading" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2
              id="instructor-courses-heading"
              className="font-serif text-2xl font-semibold text-deep-library-green"
            >
              My Course Volumes
            </h2>
            <p className="text-xs text-ink-charcoal-muted">
              Synced with <code>GET /api/courses/mine</code> · Manage publishing, rosters, and
              deletions.
            </p>
          </div>

          <Link to={ROUTES.adminCourses}>
            <Button variant="secondary" size="sm" leftIcon={<Plus className="h-4 w-4" />}>
              Open Course Studio
            </Button>
          </Link>
        </div>

        <CourseListTable
          courses={courses}
          isLoading={isLoading}
          error={error}
          isPreviewData={isPreviewData}
          onRefresh={() => void refreshCourses()}
          onEditCourse={() => navigate(ROUTES.adminCourses)}
          onToggleStatus={toggleCourseStatus}
          onDeleteCourse={removeCourse}
          onCreateClick={() => navigate(ROUTES.adminCourses)}
        />
      </section>

      {/* Enrollment Trends & Recent Platform Activity */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <Card variant="surface" padding="md" className="lg:col-span-7">
          <CardHeader divided>
            <div className="flex items-center justify-between gap-2">
              <CardTitle>Monthly Enrollment Trends</CardTitle>
              <span className="font-mono text-xs text-ink-charcoal-subtle">Jul – Dec 2026</span>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex h-48 items-end justify-between gap-3 px-2 pt-4">
              {MONTHLY_TRENDS.map((bar) => (
                <div key={bar.month} className="flex flex-1 flex-col items-center gap-2">
                  <div className={`w-full max-w-[44px] rounded-t-md ${bar.height} ${bar.color}`} />
                  <span className="text-xs font-medium text-ink-charcoal-muted">{bar.month}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card variant="surface" padding="md" className="lg:col-span-5">
          <CardHeader divided>
            <CardTitle>Recent Platform Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="divide-y divide-parchment-border/70 text-xs">
              {RECENT_ACTIVITY.map((item) => (
                <li key={item.label} className="flex items-center justify-between gap-3 py-3">
                  <span className="font-medium text-ink-charcoal">{item.label}</span>
                  <span className="shrink-0 font-mono text-ink-charcoal-subtle">{item.time}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-4 pt-3 border-t border-parchment-border/80 text-xs font-semibold text-espresso-brown">
              <Link
                to={ROUTES.adminStudents}
                className="inline-flex items-center gap-1 hover:text-deep-library-green"
              >
                Manage Students <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                to={ROUTES.adminAnalytics}
                className="inline-flex items-center gap-1 hover:text-deep-library-green"
              >
                View Analytics <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Active AuthContext / Token Session Diagnostics */}
      <AuthSessionCard />
    </div>
  );
}

