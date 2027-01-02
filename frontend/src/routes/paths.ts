import type { UserRole } from '../types/auth';

export const ROUTES = {
  home: '/',
  courses: '/courses',
  about: '/about',
  uiKit: '/ui-kit',
  verify: '/verify',
  login: '/login',
  register: '/register',
  profile: '/profile',
  unauthorized: '/unauthorized',

  // Student Portal
  studentDashboard: '/student',
  studentShelf: '/student/shelf',
  studentQuizzes: '/student/quizzes',
  studentCertificates: '/student/certificates',

  // Instructor / Admin Portal
  adminDashboard: '/admin',
  adminStudents: '/admin/students',
  adminCourses: '/admin/courses',
  adminLessons: '/admin/lessons',
  adminQuizzes: '/admin/quizzes',
  adminAnalytics: '/admin/analytics',
  adminCertificates: '/admin/certificates',
  adminAnnouncements: '/admin/announcements',
  adminSettings: '/admin/settings',
} as const;

export function getDefaultPortalForRole(role: UserRole): string {
  return role === 'instructor' ? ROUTES.adminDashboard : ROUTES.studentDashboard;
}

/**
 * Resolves a safe post-authentication destination, ensuring a user isn't
 * returned to a cross-role route after signing in with a different role.
 */
export function resolvePostAuthRedirect(fromPath: string | undefined, role: UserRole): string {
  const defaultPortal = getDefaultPortalForRole(role);
  if (!fromPath || fromPath === ROUTES.login || fromPath === ROUTES.register) {
    return defaultPortal;
  }

  if (role === 'student' && fromPath.startsWith('/admin')) {
    return defaultPortal;
  }

  if (role === 'instructor' && fromPath.startsWith('/student')) {
    return defaultPortal;
  }

  return fromPath;
}
