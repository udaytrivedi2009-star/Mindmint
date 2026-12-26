import React, { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AdminLayout } from '../../layouts/AdminLayout';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { ConfirmationDialog } from '../../components/ui/ConfirmationDialog';
import { EmptyState } from '../../components/ui/EmptyState';
import { useMindmint } from '../../context/MindmintContext';
import { Course, DifficultyLevel } from '../../types/mindmint';

export const CourseManagementPage: React.FC = () => {
  const { courses, saveCourse, toggleCourseAdminStatus, deleteCourse, notify } = useMindmint();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | Course['adminStatus']>('all');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<Course['category']>('Software Engineering');
  const [difficulty, setDifficulty] = useState<DifficultyLevel>('Intermediate');
  const [prerequisites, setPrerequisites] = useState('');
  const [description, setDescription] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<Course | null>(null);

  const formRef = useRef<HTMLElement>(null);

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return courses.filter((c) => {
      const matchQ =
        !q || c.title.toLowerCase().includes(q) || c.instructor.toLowerCase().includes(q);
      const matchS = statusFilter === 'all' || c.adminStatus === statusFilter;
      return matchQ && matchS;
    });
  }, [courses, search, statusFilter]);

  const startEdit = (course: Course) => {
    setEditingId(course.id);
    setTitle(course.title);
    setCategory(course.category);
    setDifficulty(course.difficulty);
    setPrerequisites(course.prerequisites);
    setDescription(course.description);
    formRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const resetForm = () => {
    setEditingId(null);
    setTitle('');
    setCategory('Software Engineering');
    setDifficulty('Intermediate');
    setPrerequisites('');
    setDescription('');
  };

  const handleSave = (adminStatus: Course['adminStatus']) => {
    if (!title.trim()) {
      notify('Please enter a course title before saving.', 'error');
      return;
    }
    const catKeyMap: Record<Course['category'], Course['categoryKey']> = {
      'Software Engineering': 'Engineering',
      'Computer Science': 'CS',
      'Design Craft': 'Design',
      'Artificial Intelligence': 'AI',
      Cybersecurity: 'Security',
    };
    saveCourse({
      id: editingId ?? undefined,
      title: title.trim(),
      category,
      categoryKey: catKeyMap[category],
      difficulty,
      prerequisites: prerequisites.trim() || 'None',
      description:
        description.trim() ||
        'Structured academic volume with guided chapters, study materials, and assessments.',
      adminStatus,
    });
    resetForm();
  };

  return (
    <AdminLayout
      title="Course Catalogue Administration"
      headerRight={
        <button
          type="button"
          onClick={() => {
            resetForm();
            formRef.current?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="px-gutter-lg py-gutter-xs min-h-[40px] rounded bg-antique-brass-gold text-on-antique-brass-gold font-label text-label-lg hover:opacity-90"
        >
          + Create Course
        </button>
      }
    >
      <div className="p-gutter-lg lg:p-gutter-xl max-w-7xl w-full mx-auto flex flex-col gap-gutter-lg">
        <div className="flex flex-wrap gap-gutter-sm">
          <input
            type="search"
            aria-label="Search courses"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter courses by title or instructor..."
            className="min-h-[40px] w-full sm:w-72 px-gutter-md rounded bg-surface-container-high border border-outline-variant font-body text-body-md"
          />
          <select
            aria-label="Filter courses by status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as 'all' | Course['adminStatus'])}
            className="min-h-[40px] px-gutter-md rounded bg-surface-container-high border border-outline-variant font-body text-body-sm"
          >
            <option value="all">All Statuses</option>
            <option value="Published">Published</option>
            <option value="Draft">Draft</option>
            <option value="Archived">Archived</option>
          </select>
        </div>

        {filtered.length > 0 ? (
          <div className="bg-surface-container border border-outline-variant rounded-lg overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse tabular-nums">
                <thead className="bg-deep-library-green text-on-deep-library-green border-b border-antique-brass-gold/50">
                  <tr>
                    <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md">
                      Course Title
                    </th>
                    <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md">
                      Category
                    </th>
                    <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md">
                      Instructor
                    </th>
                    <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md">
                      Enrollments
                    </th>
                    <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md">
                      Status
                    </th>
                    <th
                      scope="col"
                      className="px-gutter-md py-gutter-sm font-label text-label-md text-right"
                    >
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant font-body text-body-md">
                  {filtered.map((course) => (
                    <tr key={course.id} className="hover:bg-surface-container-low transition-colors">
                      <td className="px-gutter-md py-gutter-sm font-semibold text-deep-library-green">
                        {course.title}
                      </td>
                      <td className="px-gutter-md py-gutter-sm">{course.category}</td>
                      <td className="px-gutter-md py-gutter-sm">{course.instructor}</td>
                      <td className="px-gutter-md py-gutter-sm">
                        {course.enrollments.toLocaleString()}
                      </td>
                      <td className="px-gutter-md py-gutter-sm">
                        <StatusBadge
                          variant={
                            course.adminStatus === 'Published'
                              ? 'success'
                              : course.adminStatus === 'Draft'
                                ? 'warning'
                                : 'neutral'
                          }
                        >
                          {course.adminStatus}
                        </StatusBadge>
                      </td>
                      <td className="px-gutter-md py-gutter-sm text-right whitespace-nowrap">
                        <Link
                          to="/admin/lessons"
                          className="font-label text-label-md text-deep-library-green hover:underline mr-3"
                        >
                          Lessons
                        </Link>
                        <button
                          type="button"
                          onClick={() => startEdit(course)}
                          className="font-label text-label-md text-espresso-brown hover:underline mr-3"
                        >
                          Edit
                        </button>
                        {course.adminStatus === 'Published' ? (
                          <button
                            type="button"
                            onClick={() => toggleCourseAdminStatus(course.id, 'Archived')}
                            className="font-label text-label-md text-muted-burgundy hover:underline mr-3"
                          >
                            Archive
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => toggleCourseAdminStatus(course.id, 'Published')}
                            className="font-label text-label-md text-deep-library-green hover:underline mr-3"
                          >
                            Publish
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(course)}
                          className="font-label text-label-md text-muted-burgundy hover:underline"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <EmptyState
            title="No Courses Match Your Filter"
            description="Adjust your search query or publication status filter to view catalogue volumes."
            actionLabel="Show All Courses"
            onAction={() => {
              setSearch('');
              setStatusFilter('all');
            }}
          />
        )}

        {/* Course Authoring Form */}
        <section
          ref={formRef}
          className="bg-surface-container border border-antique-brass-gold rounded-lg p-gutter-xl flex flex-col gap-gutter-md"
        >
          <div className="flex items-center justify-between border-b border-outline-variant pb-gutter-sm">
            <h2 className="font-headline text-headline-md text-deep-library-green">
              {editingId ? 'Edit Volume Details' : 'Create or Edit Volume'}
            </h2>
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="font-label text-label-md text-muted-burgundy hover:underline"
              >
                Cancel Editing
              </button>
            )}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSave('Published');
            }}
            className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md"
          >
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md text-deep-library-green">Course Title</span>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Distributed Systems Architecture"
                className="min-h-[44px] px-gutter-md rounded bg-surface-container-high border border-outline-variant"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md text-deep-library-green">Category</span>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as Course['category'])}
                className="min-h-[44px] px-gutter-md rounded bg-surface-container-high border border-outline-variant"
              >
                <option value="Software Engineering">Software Engineering</option>
                <option value="Computer Science">Computer Science</option>
                <option value="Design Craft">Design Craft</option>
                <option value="Artificial Intelligence">Artificial Intelligence</option>
                <option value="Cybersecurity">Cybersecurity</option>
              </select>
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md text-deep-library-green">Difficulty</span>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value as DifficultyLevel)}
                className="min-h-[44px] px-gutter-md rounded bg-surface-container-high border border-outline-variant"
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md text-deep-library-green">
                Prerequisites
              </span>
              <input
                type="text"
                value={prerequisites}
                onChange={(e) => setPrerequisites(e.target.value)}
                placeholder="Operating Systems & Networking"
                className="min-h-[44px] px-gutter-md rounded bg-surface-container-high border border-outline-variant"
              />
            </label>
            <label className="md:col-span-2 flex flex-col gap-1">
              <span className="font-label text-label-md text-deep-library-green">
                Course Description &amp; Completion Requirements
              </span>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="p-gutter-md rounded bg-surface-container-high border border-outline-variant"
                placeholder="Describe learning outcomes and passing requirements..."
              />
            </label>
            <div className="md:col-span-2 flex flex-wrap justify-end gap-gutter-sm">
              <button
                type="button"
                onClick={() => handleSave('Draft')}
                className="px-gutter-lg py-gutter-sm min-h-[44px] rounded border border-outline-variant text-deep-library-green font-label text-label-lg hover:bg-surface-container-low"
              >
                Save Draft
              </button>
              <button
                type="submit"
                className="px-gutter-lg py-gutter-sm min-h-[44px] rounded bg-antique-brass-gold text-on-antique-brass-gold font-label text-label-lg hover:opacity-90"
              >
                Publish Volume
              </button>
            </div>
          </form>
        </section>
      </div>

      <ConfirmationDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => deleteTarget && deleteCourse(deleteTarget.id)}
        title="Delete Course Volume?"
        description={`Remove "${deleteTarget?.title}" from the local demonstration catalogue? This only affects local frontend state.`}
        confirmLabel="Delete Volume"
        destructive
      />
    </AdminLayout>
  );
};
