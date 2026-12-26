import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { StudentLayout } from '../../layouts/StudentLayout';
import { EmptyState } from '../../components/ui/EmptyState';
import { useMindmint } from '../../context/MindmintContext';

type ShelfTab = 'all' | 'enrolled' | 'completed' | 'saved';

export const MyShelfPage: React.FC = () => {
  const { courses, enrollCourse, removeShelfBookmark } = useMindmint();
  const [activeTab, setActiveTab] = useState<ShelfTab>('all');
  const [query, setQuery] = useState('');

  const shelfCourses = useMemo(
    () =>
      courses.filter(
        (c) =>
          c.enrollmentStatus === 'enrolled' ||
          c.enrollmentStatus === 'completed' ||
          c.enrollmentStatus === 'saved'
      ),
    [courses]
  );

  const counts = useMemo(
    () => ({
      all: shelfCourses.length,
      enrolled: shelfCourses.filter((c) => c.enrollmentStatus === 'enrolled').length,
      completed: shelfCourses.filter((c) => c.enrollmentStatus === 'completed').length,
      saved: shelfCourses.filter((c) => c.enrollmentStatus === 'saved').length,
    }),
    [shelfCourses]
  );

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return shelfCourses.filter((c) => {
      const tabMatch = activeTab === 'all' || c.enrollmentStatus === activeTab;
      const queryMatch =
        !q || c.title.toLowerCase().includes(q) || c.instructor.toLowerCase().includes(q);
      return tabMatch && queryMatch;
    });
  }, [shelfCourses, activeTab, query]);

  return (
    <StudentLayout
      headerTitle="My Digital Bookshelf"
      mainVariant="green"
      headerRightSlot={
        <Link
          to="/student/catalogue"
          className="px-gutter-md py-gutter-xs min-h-[40px] inline-flex items-center rounded bg-antique-brass-gold text-on-antique-brass-gold font-label text-label-lg hover:opacity-90"
        >
          + Add Volume
        </Link>
      }
    >
      <div className="p-gutter-lg lg:p-gutter-xl">
        <div className="max-w-7xl mx-auto flex flex-col gap-gutter-lg">
          {/* Shelf Controls & Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-gutter-md">
            <div role="tablist" aria-label="Shelf filter" className="flex flex-wrap gap-gutter-sm">
              {(
                [
                  { id: 'all', label: `All (${counts.all})` },
                  { id: 'enrolled', label: `In Progress (${counts.enrolled})` },
                  { id: 'completed', label: `Completed (${counts.completed})` },
                  { id: 'saved', label: `Saved (${counts.saved})` },
                ] as const
              ).map((tab) => {
                const isSelected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-gutter-md py-gutter-xs rounded font-label text-label-lg transition-colors ${
                      isSelected
                        ? 'bg-antique-brass-gold text-on-antique-brass-gold'
                        : 'bg-espresso-brown text-warm-parchment border border-antique-brass-gold/40 hover:border-antique-brass-gold'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <input
              type="search"
              aria-label="Filter shelf"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter shelf..."
              className="min-h-[40px] px-gutter-md rounded bg-warm-parchment text-ink-charcoal border border-antique-brass-gold font-body text-body-md w-full sm:w-64"
            />
          </div>

          {/* Espresso Brown Bookshelf Container */}
          {filtered.length > 0 ? (
            <section className="bg-espresso-brown text-on-espresso-brown rounded-lg border-2 border-antique-brass-gold/70 p-gutter-lg md:p-gutter-xl shadow-lg flex flex-col gap-gutter-xl">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg md:gap-gutter-xl border-b-8 border-antique-brass-gold/50 pb-gutter-xl">
                {filtered.map((course) => (
                  <article
                    key={course.id}
                    className="flex gap-gutter-lg items-center bg-surface-dark/40 p-gutter-md rounded border border-antique-brass-gold/30"
                  >
                    {course.coverImage ? (
                      <img
                        src={course.coverImage}
                        alt={course.title}
                        className="w-24 h-32 object-cover rounded-sm border border-antique-brass-gold shrink-0"
                      />
                    ) : (
                      <div className="w-24 h-32 bg-deep-library-green rounded-sm border border-antique-brass-gold shrink-0 flex items-center justify-center p-2 text-center">
                        <span className="font-headline text-label-sm text-antique-brass-gold">
                          {course.shortSpineTitle}
                        </span>
                      </div>
                    )}

                    <div className="flex-1 flex flex-col gap-1 min-w-0">
                      <span className="font-label text-label-sm text-antique-brass-gold uppercase">
                        {course.enrollmentStatus === 'completed'
                          ? 'Completed · 100%'
                          : course.enrollmentStatus === 'saved'
                            ? 'Bookmarked'
                            : `In Progress · ${course.progress}%`}
                      </span>
                      <h2 className="font-headline text-headline-sm text-warm-parchment">
                        {course.title}
                      </h2>
                      <p className="font-body text-body-sm text-warm-parchment/75">
                        {course.enrollmentStatus === 'saved'
                          ? `${course.instructor} · ${course.totalLessons} lessons`
                          : `Last accessed: ${course.lastAccessedLabel}`}
                      </p>

                      {course.enrollmentStatus !== 'saved' && (
                        <div className="w-full h-2 bg-warm-parchment/20 rounded-full overflow-hidden my-1">
                          <div
                            className="h-full bg-antique-brass-gold"
                            style={{ width: `${course.progress}%` }}
                          />
                        </div>
                      )}

                      <div className="flex flex-wrap items-center gap-gutter-sm mt-1">
                        {course.enrollmentStatus === 'completed' ? (
                          <Link
                            to="/student/certificates"
                            className="px-gutter-md py-1.5 rounded border border-antique-brass-gold text-antique-brass-gold font-label text-label-md hover:bg-deep-library-green"
                          >
                            View Certificate
                          </Link>
                        ) : course.enrollmentStatus === 'saved' ? (
                          <>
                            <button
                              type="button"
                              onClick={() => enrollCourse(course.id)}
                              className="px-gutter-md py-1.5 rounded bg-antique-brass-gold text-on-antique-brass-gold font-label text-label-md"
                            >
                              Enroll Now
                            </button>
                            <button
                              type="button"
                              onClick={() => removeShelfBookmark(course.id)}
                              className="px-gutter-sm py-1.5 rounded border border-warm-parchment/30 text-warm-parchment/80 hover:text-warm-parchment font-label text-label-sm"
                            >
                              Remove Bookmark
                            </button>
                          </>
                        ) : (
                          <Link
                            to={`/student/lessons/${course.currentLessonId}`}
                            className="px-gutter-md py-1.5 rounded bg-antique-brass-gold text-on-antique-brass-gold font-label text-label-md hover:opacity-90"
                          >
                            Continue Learning
                          </Link>
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ) : (
            <EmptyState
              title="No Volumes on This Shelf Filter"
              description="Clear your shelf filter or browse the Mindmint catalogue to add new courses."
              actionLabel="Show All Volumes"
              onAction={() => {
                setActiveTab('all');
                setQuery('');
              }}
            />
          )}
        </div>
      </div>
    </StudentLayout>
  );
};
