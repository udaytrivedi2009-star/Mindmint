import {
  Award,
  BarChart3,
  BookOpen,
  ClipboardList,
  FileText,
  LayoutDashboard,
  Megaphone,
  Shield,
  Users,
  type LucideIcon,
} from 'lucide-react';
import { ROUTES } from '../../routes/paths';

export interface AdminNavItem {
  label: string;
  to: string;
  end?: boolean;
  icon: LucideIcon;
}

export const ADMIN_NAV_ITEMS: AdminNavItem[] = [
  { label: 'Overview', to: ROUTES.adminDashboard, end: true, icon: LayoutDashboard },
  { label: 'Students', to: ROUTES.adminStudents, icon: Users },
  { label: 'Courses', to: ROUTES.adminCourses, icon: BookOpen },
  { label: 'Lessons & Materials', to: ROUTES.adminLessons, icon: FileText },
  { label: 'Quizzes & Exams', to: ROUTES.adminQuizzes, icon: ClipboardList },
  { label: 'Results & Analytics', to: ROUTES.adminAnalytics, icon: BarChart3 },
  { label: 'Certificates', to: ROUTES.adminCertificates, icon: Award },
  { label: 'Announcements', to: ROUTES.adminAnnouncements, icon: Megaphone },
  { label: 'Settings & Roles', to: ROUTES.adminSettings, icon: Shield },
];

export interface AdminPageMeta {
  title: string;
  subtitle?: string;
}

export const ADMIN_PAGE_META: Record<string, AdminPageMeta> = {
  [ROUTES.adminDashboard]: {
    title: 'Administrative Overview',
    subtitle: 'Manage your published volumes, track enrollments, and review recent platform activity.',
  },
  [ROUTES.adminCourses]: {
    title: 'Course Catalogue Administration',
    subtitle: 'Create, publish, update, and audit your instructor course volumes.',
  },
  [ROUTES.adminStudents]: {
    title: 'Student Directory & Management',
    subtitle: 'Review enrolled scholars, course progress, and account statuses.',
  },
  [ROUTES.adminLessons]: {
    title: 'Lesson & Material Studio',
    subtitle: 'Structure chapters, structured reading lessons, and downloadable study materials.',
  },
  [ROUTES.adminQuizzes]: {
    title: 'Quiz & Examination Builder',
    subtitle: 'Author timed assessments, passing thresholds, and question banks.',
  },
  [ROUTES.adminAnalytics]: {
    title: 'Results & Analytics',
    subtitle: 'Cohort completion metrics and examination pass performance.',
  },
  [ROUTES.adminCertificates]: {
    title: 'Certificate Registry & Templates',
    subtitle: 'Issue, preview, and audit verified Mindmint completion certificates.',
  },
  [ROUTES.adminAnnouncements]: {
    title: 'Library Announcements',
    subtitle: 'Publish notices to scholar reading desks and course rosters.',
  },
  [ROUTES.adminSettings]: {
    title: 'Admin Settings & Role Governance',
    subtitle: 'Role permissions, session diagnostics, and security audit trail.',
  },
};

