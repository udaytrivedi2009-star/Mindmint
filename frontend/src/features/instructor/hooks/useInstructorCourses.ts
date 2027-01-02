import { useCallback, useEffect, useState } from 'react';
import {
  createCourse,
  deleteCourse,
  getInstructorCourses,
  updateCourse,
} from '../../../api/courseApi';
import type {
  Course,
  CreateCoursePayload,
  UpdateCoursePayload,
} from '../../../types/course';

/**
 * Shared state & CRUD actions for the Instructor Dashboard and Course Administration pages,
 * backed by `/api/courses/mine`, `/api/courses`, and `/api/courses/:id`.
 */
export function useInstructorCourses() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isPreviewData, setIsPreviewData] = useState(false);

  const refreshCourses = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await getInstructorCourses();
      setCourses(result.courses);
      setIsPreviewData(result.isPreviewData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load instructor courses.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;

    getInstructorCourses()
      .then((result) => {
        if (!active) return;
        setCourses(result.courses);
        setIsPreviewData(result.isPreviewData);
        setError(null);
      })
      .catch((err: unknown) => {
        if (!active) return;
        setError(err instanceof Error ? err.message : 'Unable to load instructor courses.');
      })
      .finally(() => {
        if (active) {
          setIsLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const addCourse = useCallback(async (payload: CreateCoursePayload) => {
    const result = await createCourse(payload);
    setCourses((prev) => [result.course, ...prev]);
    setIsPreviewData((prev) => prev || result.isPreviewData);
    return result.course;
  }, []);

  const editCourse = useCallback(async (id: string, payload: UpdateCoursePayload) => {
    const result = await updateCourse(id, payload);
    setCourses((prev) => prev.map((course) => (course.id === id ? result.course : course)));
    setIsPreviewData((prev) => prev || result.isPreviewData);
    return result.course;
  }, []);

  const toggleCourseStatus = useCallback(
    async (course: Course) => {
      const nextStatus = course.status === 'Published' ? 'Draft' : 'Published';
      await editCourse(course.id, { status: nextStatus });
    },
    [editCourse],
  );

  const removeCourse = useCallback(async (id: string) => {
    const result = await deleteCourse(id);
    setCourses((prev) => prev.filter((course) => course.id !== id));
    setIsPreviewData((prev) => prev || result.isPreviewData);
  }, []);

  return {
    courses,
    isLoading,
    error,
    isPreviewData,
    refreshCourses,
    addCourse,
    editCourse,
    toggleCourseStatus,
    removeCourse,
  };
}
