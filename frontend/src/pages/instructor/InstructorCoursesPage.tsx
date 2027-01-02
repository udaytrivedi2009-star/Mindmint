import { useRef, useState } from 'react';
import { CourseFormCard, CourseListTable, useInstructorCourses } from '../../features/instructor';
import type { Course, CreateCoursePayload } from '../../types/course';

/**
 * Mindmint Course Catalogue Administration page (`/admin/courses`):
 * combines the live instructor course table with the Create/Edit Volume form.
 */
export function InstructorCoursesPage() {
  const formSectionRef = useRef<HTMLDivElement>(null);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);

  const {
    courses,
    isLoading,
    error,
    isPreviewData,
    refreshCourses,
    addCourse,
    editCourse,
    toggleCourseStatus,
    removeCourse,
  } = useInstructorCourses();

  const scrollToForm = () => {
    formSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleEditCourse = (course: Course) => {
    setEditingCourse(course);
    scrollToForm();
  };

  const handleSubmitCourse = async (payload: CreateCoursePayload, editingId?: string) => {
    if (editingId) {
      await editCourse(editingId, payload);
      setEditingCourse(null);
      return;
    }
    await addCourse(payload);
  };

  const handleDelete = async (id: string) => {
    await removeCourse(id);
    if (editingCourse?.id === id) {
      setEditingCourse(null);
    }
  };

  return (
    <div className="space-y-8">
      <CourseListTable
        courses={courses}
        isLoading={isLoading}
        error={error}
        isPreviewData={isPreviewData}
        onRefresh={() => void refreshCourses()}
        onEditCourse={handleEditCourse}
        onToggleStatus={toggleCourseStatus}
        onDeleteCourse={handleDelete}
        onCreateClick={() => {
          setEditingCourse(null);
          scrollToForm();
        }}
      />

      <div ref={formSectionRef}>
        <CourseFormCard
          key={editingCourse?.id ?? 'new'}
          editingCourse={editingCourse}
          onCancelEdit={() => setEditingCourse(null)}
          onSubmitCourse={handleSubmitCourse}
        />
      </div>
    </div>
  );
}

