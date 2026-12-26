import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { StudentLayout } from '../../layouts/StudentLayout';
import { CourseCard } from '../../components/ui/CourseCard';
import { EmptyState } from '../../components/ui/EmptyState';
import { useMindmint } from '../../context/MindmintContext';

export const ExploreCataloguePage: React.FC = () => {
  const { courses, enrollCourse } = useMindmint();
  const [searchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') ?? '');
  const [category, setCategory] = useState('all');
  const [difficulty, setDifficulty] = useState('all');
  const [status, setStatus] = useState('all');
  const [sortBy, setSortBy] = useState<'popular' | 'newest' | 'title'>('popular');

  const publishedCourses = useMemo(
    () => courses.filter((c) => c.adminStatus !== 'Archived'),
    [courses]
  );

  const filtered = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    const list = publishedCourses.filter((course) => {
      const matchesQ =
        !q ||
        course.title.toLowerCase().includes(q) ||
        course.instructor.toLowerCase().includes(q) ||
        course.category.toLowerCase().includes(q);
      const matchesCategory = category === 'all' || course.categoryKey === category;
      const matchesDifficulty = difficulty === 'all' || course.difficulty === difficulty;
      const matchesStatus =
        status === 'all' ||
        (status === 'enrolled' &&
          (course.enrollmentStatus === 'enrolled' || course.enrollmentStatus === 'completed')) ||
        (status === 'available' &&
          (course.enrollmentStatus === 'available' || course.enrollmentStatus === 'saved'));
      return matchesQ && matchesCategory && matchesDifficulty && matchesStatus;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'title') return a.title.localeCompare(b.title);
      if (sortBy === 'newest') return b.createdAt.localeCompare(a.createdAt);
      return b.enrollments - a.enrollments;
    });
  }, [publishedCourses, searchQuery, category, difficulty, status, sortBy]);

  const resetAll = () => {
    setSearchQuery('');
    setCategory('all');
    setDifficulty('all');
    setStatus('all');
    setSortBy('popular');
  };

  return (
    <StudentLayout
      showSearch
      searchValue={searchQuery}
      onSearchChange={setSearchQuery}
      searchPlaceholder="Search by course title, subject, or instructor..."
    >
      <div className="p-gutter-lg lg:p-gutter-xl max-w-7xl w-full mx-auto flex flex-col gap-gutter-lg">
        {/* Page Heading & Filters */}
        <div className="flex flex-col gap-gutter-md border-b border-outline-variant pb-gutter-lg">
          <div className="flex flex-wrap items-end justify-between gap-gutter-md">
            <div>
              <h1 className="font-headline text-headline-lg text-deep-library-green">
                Explore the Catalogue
              </h1>
              <p className="font-body text-body-md text-muted mt-1">
                Discover curated academic volumes across engineering, design, and computer science.
              </p>
            </div>
            <div className="flex items-center gap-gutter-sm">
              <label htmlFor="cat-sort" className="font-label text-label-md text-muted">
                Sort by:
              </label>
              <select
                id="cat-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'popular' | 'newest' | 'title')}
                className="min-h-[40px] px-gutter-md rounded bg-surface-container-high border border-outline-variant font-body text-body-md text-ink-charcoal"
              >
                <option value="popular">Popularity</option>
                <option value="newest">Newest</option>
                <option value="title">Title (A–Z)</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <select
                aria-label="Filter by category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="min-h-[40px] px-gutter-md rounded bg-surface-container-high border border-outline-variant font-body text-body-sm text-ink-charcoal"
              >
                <option value="all">All Subjects</option>
                <option value="Engineering">Software Engineering</option>
                <option value="CS">Computer Science</option>
                <option value="Design">Design Craft</option>
                <option value="AI">Artificial Intelligence</option>
                <option value="Security">Cybersecurity</option>
              </select>
              <select
                aria-label="Filter by difficulty"
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
                className="min-h-[40px] px-gutter-md rounded bg-surface-container-high border border-outline-variant font-body text-body-sm text-ink-charcoal"
              >
                <option value="all">All Levels</option>
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
              <select
                aria-label="Filter by enrollment status"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="min-h-[40px] px-gutter-md rounded bg-surface-container-high border border-outline-variant font-body text-body-sm text-ink-charcoal"
              >
                <option value="all">All Statuses</option>
                <option value="enrolled">Enrolled</option>
                <option value="available">Available</option>
              </select>
              {(searchQuery || category !== 'all' || difficulty !== 'all' || status !== 'all') && (
                <button
                  type="button"
                  onClick={resetAll}
                  className="px-gutter-md py-gutter-xs min-h-[40px] rounded border border-outline-variant text-deep-library-green font-label text-label-md hover:bg-surface-container-low"
                >
                  Reset Filters
                </button>
              )}
            </div>
            <p className="font-label text-label-sm text-muted tabular-nums" aria-live="polite">
              Showing {filtered.length} of {publishedCourses.length} volumes
            </p>
          </div>
        </div>

        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {filtered.map((course) => (
              <CourseCard key={course.id} course={course} onEnroll={enrollCourse} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="No Matching Volumes Found"
            description="Try adjusting your subject, difficulty level, or search query to browse the full Mindmint catalogue."
            actionLabel="Show All Courses"
            onAction={resetAll}
          />
        )}
      </div>
    </StudentLayout>
  );
};
