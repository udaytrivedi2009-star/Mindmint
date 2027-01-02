import axios from 'axios';
import type {
  Course,
  CourseDifficulty,
  CourseEnrollmentRecord,
  CourseEnrollmentsResult,
  CourseListResult,
  CourseMutationResult,
  CourseStatus,
  CreateCoursePayload,
  UpdateCoursePayload,
} from '../types/course';
import { getStoredUser } from '../utils/tokenStorage';
import { axiosInstance, extractApiErrorMessage } from './axiosInstance';

const PREVIEW_COURSES_KEY = 'mindmint_preview_instructor_courses';

const SEED_INSTRUCTOR_COURSES: Course[] = [
  {
    id: 'crs-fullstack-web',
    title: 'Full-Stack Web Development',
    category: 'Software Engineering',
    difficulty: 'Intermediate',
    instructorName: 'Prof. Arvind Rao',
    enrollmentsCount: 8420,
    lessonsCount: 47,
    durationHours: 24,
    status: 'Published',
    prerequisites: 'JavaScript fundamentals & HTML/CSS',
    description:
      'Build production web applications with RESTful APIs, relational data modeling, and accessible React interfaces.',
    updatedAt: '2026-12-14T10:30:00.000Z',
  },
  {
    id: 'crs-dsa',
    title: 'Data Structures & Algorithms',
    category: 'Computer Science',
    difficulty: 'Intermediate',
    instructorName: 'Dr. Kavita Nair',
    enrollmentsCount: 6910,
    lessonsCount: 38,
    durationHours: 20,
    status: 'Published',
    prerequisites: 'Introductory programming in C++, Java, or Python',
    description:
      'Master trees, graph traversals, greedy algorithms, and dynamic programming with worked proofs.',
    updatedAt: '2026-12-12T16:15:00.000Z',
  },
  {
    id: 'crs-distributed-systems',
    title: 'Distributed Systems Architecture',
    category: 'Software Engineering',
    difficulty: 'Advanced',
    instructorName: 'Prof. Arvind Rao',
    enrollmentsCount: 0,
    lessonsCount: 18,
    durationHours: 16,
    status: 'Draft',
    prerequisites: 'Operating Systems & Networking',
    description:
      'Consensus protocols, replication logs, partitioning strategies, and fault-tolerant service design.',
    updatedAt: '2026-12-28T09:00:00.000Z',
  },
  {
    id: 'crs-uiux-craft',
    title: 'UI/UX Design Fundamentals',
    category: 'Design Craft',
    difficulty: 'Beginner',
    instructorName: 'Elena Vance',
    enrollmentsCount: 1510,
    lessonsCount: 24,
    durationHours: 14,
    status: 'Published',
    prerequisites: 'None required',
    description:
      'Learn visual hierarchy, typographic rhythm, color contrast, and user research methods.',
    updatedAt: '2026-11-28T11:20:00.000Z',
  },
];

const SEED_ENROLLMENTS_BY_COURSE: Record<string, CourseEnrollmentRecord[]> = {
  'crs-fullstack-web': [
    {
      id: 'enr-101',
      studentName: 'Aarav Sharma',
      studentEmail: 'aarav.sharma@mindmint.edu',
      scholarId: 'STU-2026-0412',
      enrolledAt: '2026-09-04',
      progressPercent: 68,
    },
    {
      id: 'enr-102',
      studentName: 'Neha Deshmukh',
      studentEmail: 'neha.d@mindmint.edu',
      scholarId: 'STU-2026-0418',
      enrolledAt: '2026-09-12',
      progressPercent: 82,
    },
    {
      id: 'enr-103',
      studentName: 'Rohan Mehta',
      studentEmail: 'rohan.m@mindmint.edu',
      scholarId: 'STU-2026-0391',
      enrolledAt: '2026-08-21',
      progressPercent: 14,
    },
  ],
  'crs-dsa': [
    {
      id: 'enr-201',
      studentName: 'Aarav Sharma',
      studentEmail: 'aarav.sharma@mindmint.edu',
      scholarId: 'STU-2026-0412',
      enrolledAt: '2026-09-18',
      progressPercent: 42,
    },
  ],
};

function shouldFallbackToPreview(error: unknown): boolean {
  if (!axios.isAxiosError(error)) return false;
  return !error.response || error.response.status === 404 || error.response.status === 501;
}

function readPreviewCourses(): Course[] {
  if (typeof window === 'undefined') return [...SEED_INSTRUCTOR_COURSES];
  try {
    const raw = window.localStorage.getItem(PREVIEW_COURSES_KEY);
    if (!raw) {
      window.localStorage.setItem(PREVIEW_COURSES_KEY, JSON.stringify(SEED_INSTRUCTOR_COURSES));
      return [...SEED_INSTRUCTOR_COURSES];
    }
    return JSON.parse(raw) as Course[];
  } catch {
    return [...SEED_INSTRUCTOR_COURSES];
  }
}

function writePreviewCourses(courses: Course[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(PREVIEW_COURSES_KEY, JSON.stringify(courses));
  } catch {
    // Ignore storage quota errors in preview mode
  }
}

interface RawCourseLike {
  _id?: string;
  id?: string;
  title?: string;
  category?: string;
  difficulty?: CourseDifficulty;
  instructorName?: string;
  instructor?: { fullName?: string; name?: string } | string;
  enrollmentsCount?: number;
  enrolledCount?: number;
  lessonsCount?: number;
  lessons?: unknown[];
  durationHours?: number;
  status?: CourseStatus;
  published?: boolean;
  prerequisites?: string;
  description?: string;
  updatedAt?: string;
}

function normalizeCourse(raw: RawCourseLike): Course {
  const instructorName =
    raw.instructorName ??
    (typeof raw.instructor === 'object' && raw.instructor !== null
      ? (raw.instructor.fullName ?? raw.instructor.name)
      : undefined) ??
    getStoredUser()?.fullName ??
    'Mindmint Instructor';

  const status: CourseStatus =
    raw.status ?? (raw.published === false ? 'Draft' : 'Published');

  return {
    id: raw._id ?? raw.id ?? crypto.randomUUID(),
    title: raw.title ?? 'Untitled Volume',
    category: raw.category ?? 'Computer Science',
    difficulty: raw.difficulty ?? 'Intermediate',
    instructorName,
    enrollmentsCount: raw.enrollmentsCount ?? raw.enrolledCount ?? 0,
    lessonsCount: raw.lessonsCount ?? (Array.isArray(raw.lessons) ? raw.lessons.length : 0),
    durationHours: raw.durationHours ?? 12,
    status,
    prerequisites: raw.prerequisites ?? '',
    description: raw.description ?? '',
    updatedAt: raw.updatedAt ?? new Date().toISOString(),
  };
}

function extractCourseArray(payload: unknown): RawCourseLike[] {
  if (Array.isArray(payload)) return payload as RawCourseLike[];
  if (payload && typeof payload === 'object') {
    const obj = payload as { courses?: unknown; data?: unknown };
    if (Array.isArray(obj.courses)) return obj.courses as RawCourseLike[];
    if (Array.isArray(obj.data)) return obj.data as RawCourseLike[];
  }
  return [];
}

function extractSingleCourse(payload: unknown): RawCourseLike {
  if (payload && typeof payload === 'object') {
    const obj = payload as { course?: unknown; data?: unknown };
    if (obj.course && typeof obj.course === 'object') return obj.course as RawCourseLike;
    if (obj.data && typeof obj.data === 'object') return obj.data as RawCourseLike;
  }
  return (payload ?? {}) as RawCourseLike;
}

/**
 * Fetches courses owned by the signed-in instructor (`GET /api/courses/mine`).
 */
export async function getInstructorCourses(): Promise<CourseListResult> {
  try {
    const { data } = await axiosInstance.get<unknown>('/courses/mine');
    return {
      courses: extractCourseArray(data).map(normalizeCourse),
      isPreviewData: false,
    };
  } catch (error) {
    if (shouldFallbackToPreview(error)) {
      return {
        courses: readPreviewCourses(),
        isPreviewData: true,
      };
    }
    throw new Error(extractApiErrorMessage(error, 'Failed to load instructor courses.'));
  }
}

/**
 * Fetches all published catalogue volumes (`GET /api/courses`).
 */
export async function getPublishedCourses(): Promise<CourseListResult> {
  try {
    const { data } = await axiosInstance.get<unknown>('/courses');
    return {
      courses: extractCourseArray(data).map(normalizeCourse),
      isPreviewData: false,
    };
  } catch (error) {
    if (shouldFallbackToPreview(error)) {
      return {
        courses: readPreviewCourses().filter((course) => course.status === 'Published'),
        isPreviewData: true,
      };
    }
    throw new Error(extractApiErrorMessage(error, 'Failed to load published courses.'));
  }
}

/**
 * Creates a new course volume (`POST /api/courses`).
 */
export async function createCourse(payload: CreateCoursePayload): Promise<CourseMutationResult> {
  try {
    const { data } = await axiosInstance.post<unknown>('/courses', payload);
    return {
      course: normalizeCourse(extractSingleCourse(data)),
      isPreviewData: false,
    };
  } catch (error) {
    if (shouldFallbackToPreview(error)) {
      const currentUser = getStoredUser();
      const newCourse: Course = {
        id: `crs-${Date.now()}`,
        title: payload.title,
        category: payload.category,
        difficulty: payload.difficulty,
        instructorName: currentUser?.fullName ?? 'Mindmint Instructor',
        instructorId: currentUser?.id,
        enrollmentsCount: 0,
        lessonsCount: payload.lessonsCount ?? 8,
        durationHours: payload.durationHours ?? 10,
        status: payload.status,
        prerequisites: payload.prerequisites,
        description: payload.description,
        updatedAt: new Date().toISOString(),
      };
      const existing = readPreviewCourses();
      writePreviewCourses([newCourse, ...existing]);
      return { course: newCourse, isPreviewData: true };
    }
    throw new Error(extractApiErrorMessage(error, 'Unable to create course volume.'));
  }
}

/**
 * Updates an existing course volume (`PUT /api/courses/:id`).
 */
export async function updateCourse(
  id: string,
  payload: UpdateCoursePayload,
): Promise<CourseMutationResult> {
  try {
    const { data } = await axiosInstance.put<unknown>(`/courses/${id}`, payload);
    return {
      course: normalizeCourse(extractSingleCourse(data)),
      isPreviewData: false,
    };
  } catch (error) {
    if (shouldFallbackToPreview(error)) {
      const existing = readPreviewCourses();
      const target = existing.find((course) => course.id === id);
      if (!target) {
        throw new Error('Course volume not found.');
      }
      const updated: Course = {
        ...target,
        ...payload,
        updatedAt: new Date().toISOString(),
      };
      writePreviewCourses(existing.map((course) => (course.id === id ? updated : course)));
      return { course: updated, isPreviewData: true };
    }
    throw new Error(extractApiErrorMessage(error, 'Unable to update course volume.'));
  }
}

/**
 * Deletes an instructor course (`DELETE /api/courses/:id`).
 */
export async function deleteCourse(id: string): Promise<{ isPreviewData: boolean }> {
  try {
    await axiosInstance.delete(`/courses/${id}`);
    return { isPreviewData: false };
  } catch (error) {
    if (shouldFallbackToPreview(error)) {
      const existing = readPreviewCourses();
      writePreviewCourses(existing.filter((course) => course.id !== id));
      return { isPreviewData: true };
    }
    throw new Error(extractApiErrorMessage(error, 'Unable to delete course volume.'));
  }
}

/**
 * Fetches students enrolled in a specific course (`GET /api/enrollments/course/:courseId`).
 */
export async function getCourseEnrollments(courseId: string): Promise<CourseEnrollmentsResult> {
  try {
    const { data } = await axiosInstance.get<unknown>(`/enrollments/course/${courseId}`);
    const list = Array.isArray(data)
      ? data
      : ((data as { enrollments?: unknown[]; data?: unknown[] })?.enrollments ??
        (data as { data?: unknown[] })?.data ??
        []);

    const normalized: CourseEnrollmentRecord[] = list.map((item) => {
      const rec = item as {
        _id?: string;
        id?: string;
        student?: { fullName?: string; name?: string; email?: string; scholarId?: string };
        studentName?: string;
        studentEmail?: string;
        scholarId?: string;
        createdAt?: string;
        enrolledAt?: string;
        progressPercent?: number;
      };

      return {
        id: rec._id ?? rec.id ?? crypto.randomUUID(),
        studentName: rec.studentName ?? rec.student?.fullName ?? rec.student?.name ?? 'Scholar',
        studentEmail: rec.studentEmail ?? rec.student?.email ?? 'scholar@mindmint.edu',
        scholarId: rec.scholarId ?? rec.student?.scholarId ?? 'STU-2026',
        enrolledAt: (rec.enrolledAt ?? rec.createdAt ?? new Date().toISOString()).slice(0, 10),
        progressPercent: rec.progressPercent ?? 0,
      };
    });

    return { enrollments: normalized, isPreviewData: false };
  } catch (error) {
    if (shouldFallbackToPreview(error)) {
      return {
        enrollments: SEED_ENROLLMENTS_BY_COURSE[courseId] ?? [],
        isPreviewData: true,
      };
    }
    throw new Error(extractApiErrorMessage(error, 'Unable to load enrolled students.'));
  }
}

