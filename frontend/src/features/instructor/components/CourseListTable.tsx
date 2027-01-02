import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  Loader2,
  Pencil,
  RefreshCw,
  Search,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { getCourseEnrollments } from '../../../api/courseApi';
import { Badge, Button, Card, EmptyState, Input, Select } from '../../../components/ui';
import type { Course, CourseEnrollmentRecord, CourseStatus } from '../../../types/course';

export interface CourseListTableProps {
  courses: Course[];
  isLoading: boolean;
  error: string | null;
  isPreviewData?: boolean;
  onRefresh: () => void;
  onEditCourse?: (course: Course) => void;
  onToggleStatus: (course: Course) => Promise<void>;
  onDeleteCourse: (courseId: string) => Promise<void>;
  onCreateClick?: () => void;
}

const STATUS_BADGE_VARIANT: Record<CourseStatus, 'green' | 'brass' | 'default'> = {
  Published: 'green',
  Draft: 'brass',
  Archived: 'default',
};

/**
 * Horizontally scrollable Mindmint course administration table with search,
 * status/category filters, publish/draft toggle, delete confirmation, and
 * an enrolled students modal backed by `GET /api/enrollments/course/:courseId`.
 */
export function CourseListTable({
  courses,
  isLoading,
  error,
  isPreviewData = false,
  onRefresh,
  onEditCourse,
  onToggleStatus,
  onDeleteCourse,
  onCreateClick,
}: CourseListTableProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | CourseStatus>('All');
  const [busyCourseId, setBusyCourseId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // Enrollment modal state
  const [rosterCourse, setRosterCourse] = useState<Course | null>(null);
  const [enrollments, setEnrollments] = useState<CourseEnrollmentRecord[]>([]);
  const [rosterLoading, setRosterLoading] = useState(false);
  const [rosterError, setRosterError] = useState<string | null>(null);

  const filteredCourses = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    return courses.filter((course) => {
      const matchesStatus = statusFilter === 'All' || course.status === statusFilter;
      const matchesQuery =
        !query ||
        course.title.toLowerCase().includes(query) ||
        course.category.toLowerCase().includes(query) ||
        course.instructorName.toLowerCase().includes(query);
      return matchesStatus && matchesQuery;
    });
  }, [courses, searchTerm, statusFilter]);

  // Escape & body scroll lock for Enrollment Roster Modal
  useEffect(() => {
    if (!rosterCourse) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setRosterCourse(null);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [rosterCourse]);

  const handleOpenRoster = async (course: Course) => {
    setRosterCourse(course);
    setRosterLoading(true);
    setRosterError(null);
    try {
      const result = await getCourseEnrollments(course.id);
      setEnrollments(result.enrollments);
    } catch (err) {
      setRosterError(err instanceof Error ? err.message : 'Unable to load enrollments.');
      setEnrollments([]);
    } finally {
      setRosterLoading(false);
    }
  };

  const handleStatusChange = async (course: Course) => {
    setBusyCourseId(course.id);
    try {
      await onToggleStatus(course);
    } finally {
      setBusyCourseId(null);
    }
  };

  const handleDeleteConfirm = async (courseId: string) => {
    setBusyCourseId(courseId);
    try {
      await onDeleteCourse(courseId);
      setConfirmDeleteId(null);
    } finally {
      setBusyCourseId(null);
    }
  };

  return (
    <div className="space-y-4">
      {/* Filter & Search Toolbar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 flex-wrap items-center gap-3">
          <Input
            placeholder="Search course title, category, or instructor..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            leftIcon={<Search className="h-4 w-4" />}
            inputSize="sm"
            containerClassName="w-full sm:max-w-xs"
            aria-label="Search instructor courses"
          />

          <Select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as 'All' | CourseStatus)}
            inputSize="sm"
            containerClassName="w-40"
            aria-label="Filter courses by status"
          >
            <option value="All">All Statuses</option>
            <option value="Published">Published</option>
            <option value="Draft">Draft</option>
            <option value="Archived">Archived</option>
          </Select>

          {(searchTerm || statusFilter !== 'All') ? (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setSearchTerm('');
                setStatusFilter('All');
              }}
            >
              Reset Filters
            </Button>
          ) : null}
        </div>

        <div className="flex items-center gap-2.5">
          {isPreviewData ? (
            <Badge variant="brass" mono size="md">
              PREVIEW SYNC
            </Badge>
          ) : null}
          <Button
            variant="outline"
            size="sm"
            onClick={onRefresh}
            disabled={isLoading}
            leftIcon={
              <RefreshCw className={`h-3.5 w-3.5 ${isLoading ? 'animate-spin' : ''}`} />
            }
          >
            Refresh
          </Button>
        </div>
      </div>

      {/* Error Banner */}
      {error ? (
        <div
          role="alert"
          className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-muted-burgundy/40 bg-[#FBF3F4] px-4 py-3 text-xs font-medium text-muted-burgundy"
        >
          <span className="flex items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            {error}
          </span>
          <Button variant="danger-outline" size="sm" onClick={onRefresh}>
            Retry
          </Button>
        </div>
      ) : null}

      {/* Loading State */}
      {isLoading ? (
        <Card variant="surface" padding="lg" className="flex items-center justify-center gap-3">
          <Loader2 className="h-5 w-5 animate-spin text-deep-library-green" aria-hidden="true" />
          <span className="text-sm font-medium text-deep-library-green">
            Loading instructor volumes from library catalogue...
          </span>
        </Card>
      ) : filteredCourses.length === 0 ? (
        <EmptyState
          icon={<BookOpen className="h-5 w-5" />}
          title={courses.length === 0 ? 'No Course Volumes Yet' : 'No Matching Volumes'}
          description={
            courses.length === 0
              ? 'Create your first structured academic volume to publish lessons and enroll scholars.'
              : 'No courses matched your current search or status filter.'
          }
          actionLabel={courses.length === 0 ? onCreateClick ? '+ Create First Course' : undefined : 'Clear Filters'}
          onAction={
            courses.length === 0
              ? onCreateClick
              : () => {
                  setSearchTerm('');
                  setStatusFilter('All');
                }
          }
        />
      ) : (
        <Card variant="surface" padding="none" className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] border-collapse text-left text-sm">
              <thead>
                <tr className="bg-deep-library-green text-surface-container">
                  <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider">
                    Course Title
                  </th>
                  <th className="px-4 py-3.5 text-xs font-semibold uppercase tracking-wider">
                    Category
                  </th>
                  <th className="px-4 py-3.5 text-xs font-semibold uppercase tracking-wider">
                    Difficulty
                  </th>
                  <th className="px-4 py-3.5 text-xs font-semibold uppercase tracking-wider">
                    Enrollments
                  </th>
                  <th className="px-4 py-3.5 text-xs font-semibold uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-5 py-3.5 text-right text-xs font-semibold uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-parchment-border/80">
                {filteredCourses.map((course) => {
                  const isBusy = busyCourseId === course.id;
                  const isConfirmingDelete = confirmDeleteId === course.id;

                  return (
                    <tr
                      key={course.id}
                      className="transition-colors hover:bg-warm-parchment/45"
                    >
                      <td className="px-5 py-4">
                        <p className="font-semibold text-deep-library-green">{course.title}</p>
                        <p className="mt-0.5 text-xs text-ink-charcoal-subtle">
                          {course.instructorName} · {course.lessonsCount} lessons ·{' '}
                          {course.durationHours}h
                        </p>
                      </td>

                      <td className="px-4 py-4 text-ink-charcoal-muted">{course.category}</td>

                      <td className="px-4 py-4">
                        <Badge variant="outline">{course.difficulty}</Badge>
                      </td>

                      <td className="px-4 py-4 font-mono text-xs font-medium tabular-nums text-ink-charcoal">
                        {course.enrollmentsCount.toLocaleString()}
                      </td>

                      <td className="px-4 py-4">
                        <Badge variant={STATUS_BADGE_VARIANT[course.status]}>
                          {course.status}
                        </Badge>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => void handleOpenRoster(course)}
                            className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-deep-library-green hover:bg-warm-parchment focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-antique-brass-gold"
                            title="View enrolled students"
                          >
                            <Users className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Students</span>
                          </button>

                          {onEditCourse ? (
                            <button
                              type="button"
                              onClick={() => onEditCourse(course)}
                              disabled={isBusy}
                              className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-espresso-brown hover:bg-warm-parchment focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-antique-brass-gold disabled:opacity-50"
                            >
                              <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Edit</span>
                            </button>
                          ) : null}

                          <button
                            type="button"
                            onClick={() => void handleStatusChange(course)}
                            disabled={isBusy}
                            className="rounded-md px-2 py-1 text-xs font-semibold text-deep-library-green hover:bg-warm-parchment focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-antique-brass-gold disabled:opacity-50"
                          >
                            {course.status === 'Published' ? 'Unpublish' : 'Publish'}
                          </button>

                          {isConfirmingDelete ? (
                            <div className="inline-flex items-center gap-1.5 rounded-md border border-muted-burgundy/40 bg-[#FBF3F4] px-2 py-1">
                              <button
                                type="button"
                                onClick={() => void handleDeleteConfirm(course.id)}
                                disabled={isBusy}
                                className="text-xs font-semibold text-muted-burgundy hover:underline"
                              >
                                {isBusy ? 'Deleting...' : 'Confirm'}
                              </button>
                              <span className="text-parchment-border">|</span>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(null)}
                                disabled={isBusy}
                                className="text-xs text-ink-charcoal-muted hover:underline"
                              >
                                Cancel
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(course.id)}
                              disabled={isBusy}
                              className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-muted-burgundy hover:bg-muted-burgundy/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-antique-brass-gold disabled:opacity-50"
                            >
                              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Delete</span>
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {/* Enrolled Students Modal (GET /api/enrollments/course/:courseId) */}
      {rosterCourse ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-ink-charcoal/55 backdrop-blur-[1px]"
            aria-hidden="true"
            onClick={() => setRosterCourse(null)}
          />
          <Card
            role="dialog"
            aria-modal="true"
            aria-labelledby="roster-modal-title"
            variant="parchment"
            padding="md"
            className="relative z-10 w-full max-w-xl border-antique-brass-gold/60 shadow-library-dark"
          >
            <div className="flex items-start justify-between gap-3 border-b border-parchment-border pb-3">
              <div>
                <Badge variant="green" mono>
                  COURSE ENROLLMENTS
                </Badge>
                <h3
                  id="roster-modal-title"
                  className="mt-1.5 font-serif text-xl font-semibold text-deep-library-green"
                >
                  {rosterCourse.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setRosterCourse(null)}
                aria-label="Close enrollment roster"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-parchment-border bg-surface-container text-deep-library-green hover:border-antique-brass-gold"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-4 max-h-80 overflow-y-auto">
              {rosterLoading ? (
                <div className="flex items-center justify-center gap-2 py-8 text-sm text-deep-library-green">
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>Loading enrolled scholars...</span>
                </div>
              ) : rosterError ? (
                <p role="alert" className="py-4 text-xs font-medium text-muted-burgundy">
                  {rosterError}
                </p>
              ) : enrollments.length === 0 ? (
                <p className="py-6 text-center text-sm text-ink-charcoal-muted">
                  No scholars enrolled in this volume yet.
                </p>
              ) : (
                <div className="divide-y divide-parchment-border rounded-lg border border-parchment-border bg-surface-container">
                  {enrollments.map((student) => (
                    <div
                      key={student.id}
                      className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-xs"
                    >
                      <div>
                        <p className="font-semibold text-deep-library-green">
                          {student.studentName}
                        </p>
                        <p className="text-ink-charcoal-subtle">
                          {student.studentEmail} · Enrolled {student.enrolledAt}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" mono>
                          {student.scholarId}
                        </Badge>
                        <Badge variant="brass" mono>
                          {student.progressPercent}%
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="mt-4 flex justify-end border-t border-parchment-border pt-3">
              <Button variant="secondary" size="sm" onClick={() => setRosterCourse(null)}>
                Close Roster
              </Button>
            </div>
          </Card>
        </div>
      ) : null}
    </div>
  );
}

