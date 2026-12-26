import React, { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { MindmintProvider } from './context/MindmintContext';
import { ToastContainer } from './components/ui/ToastContainer';
import { ErrorBoundary } from './components/ErrorBoundary';

import { HomePage } from './pages/public/HomePage';
import { SignInPage } from './pages/public/SignInPage';
import { CreateAccountPage } from './pages/public/CreateAccountPage';

import { StudentDashboardPage } from './pages/student/StudentDashboardPage';
import { ExploreCataloguePage } from './pages/student/ExploreCataloguePage';
import { CourseDetailsPage } from './pages/student/CourseDetailsPage';
import { LessonReadingRoomPage } from './pages/student/LessonReadingRoomPage';
import { QuizExaminationPage } from './pages/student/QuizExaminationPage';
import { QuizResultsPage } from './pages/student/QuizResultsPage';
import { MyShelfPage } from './pages/student/MyShelfPage';
import { LearningProgressPage } from './pages/student/LearningProgressPage';
import { CertificatesPage } from './pages/student/CertificatesPage';
import { ProfileSettingsPage } from './pages/student/ProfileSettingsPage';

import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';
import { StudentManagementPage } from './pages/admin/StudentManagementPage';
import { CourseManagementPage } from './pages/admin/CourseManagementPage';
import { LessonMaterialManagementPage } from './pages/admin/LessonMaterialManagementPage';
import { QuizExamManagementPage } from './pages/admin/QuizExamManagementPage';
import { ResultsAnalyticsPage } from './pages/admin/ResultsAnalyticsPage';
import { CertificateManagementPage } from './pages/admin/CertificateManagementPage';
import { AnnouncementsPage } from './pages/admin/AnnouncementsPage';
import { AdminSettingsRolesPage } from './pages/admin/AdminSettingsRolesPage';
import { NotFoundPage } from './pages/NotFoundPage';

const ROUTE_TITLES: Array<[string, string]> = [
  ['/', 'Mindmint — Learn · Practice · Grow'],
  ['/sign-in', 'Sign In — Mindmint'],
  ['/create-account', 'Create Account — Mindmint'],
  ['/student/dashboard', 'Student Dashboard — Mindmint'],
  ['/student/catalogue', 'Explore the Catalogue — Mindmint'],
  ['/student/courses', 'Course Details — Mindmint'],
  ['/student/lessons', 'Lesson Reading Room — Mindmint'],
  ['/student/quiz-results', 'Quiz Results — Mindmint'],
  ['/student/quiz', 'Quiz & Examination — Mindmint'],
  ['/student/my-shelf', 'My Shelf — Mindmint'],
  ['/student/progress', 'Learning Progress — Mindmint'],
  ['/student/certificates', 'Certificates — Mindmint'],
  ['/student/profile', 'Profile & Settings — Mindmint'],
  ['/admin/dashboard', 'Admin Dashboard — Mindmint'],
  ['/admin/students', 'Student Management — Mindmint Admin'],
  ['/admin/courses', 'Course Management — Mindmint Admin'],
  ['/admin/lessons', 'Lesson & Material Management — Mindmint Admin'],
  ['/admin/exams', 'Quiz & Exam Management — Mindmint Admin'],
  ['/admin/analytics', 'Results & Analytics — Mindmint Admin'],
  ['/admin/certificates', 'Certificate Management — Mindmint Admin'],
  ['/admin/announcements', 'Announcements & Notifications — Mindmint Admin'],
  ['/admin/settings', 'Admin Settings & Roles — Mindmint Admin'],
];

const DocumentTitleUpdater: React.FC = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const matched = ROUTE_TITLES.find(([prefix]) =>
      prefix === '/' ? pathname === '/' : pathname.startsWith(prefix)
    );
    document.title = matched ? matched[1] : 'Mindmint — Learn · Practice · Grow';
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
};

export const App: React.FC = () => {
  return (
    <ErrorBoundary>
      <MindmintProvider>
        <BrowserRouter>
          <DocumentTitleUpdater />
          <Routes>
          {/* Public & Auth (Pages 01-03) */}
          <Route path="/" element={<HomePage />} />
          <Route path="/sign-in" element={<SignInPage />} />
          <Route path="/create-account" element={<CreateAccountPage />} />

          {/* Student Portal (Pages 04-13) */}
          <Route path="/student" element={<Navigate to="/student/dashboard" replace />} />
          <Route path="/student/dashboard" element={<StudentDashboardPage />} />
          <Route path="/student/catalogue" element={<ExploreCataloguePage />} />
          <Route path="/student/courses" element={<CourseDetailsPage />} />
          <Route path="/student/courses/:courseId" element={<CourseDetailsPage />} />
          <Route path="/student/lessons" element={<LessonReadingRoomPage />} />
          <Route path="/student/lessons/:lessonId" element={<LessonReadingRoomPage />} />
          <Route path="/student/quiz" element={<QuizExaminationPage />} />
          <Route path="/student/quiz/:quizId" element={<QuizExaminationPage />} />
          <Route path="/student/quiz-results" element={<QuizResultsPage />} />
          <Route path="/student/my-shelf" element={<MyShelfPage />} />
          <Route path="/student/progress" element={<LearningProgressPage />} />
          <Route path="/student/certificates" element={<CertificatesPage />} />
          <Route path="/student/profile" element={<ProfileSettingsPage />} />

          {/* Admin Portal (Pages 14-22) */}
          <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
          <Route path="/admin/students" element={<StudentManagementPage />} />
          <Route path="/admin/courses" element={<CourseManagementPage />} />
          <Route path="/admin/lessons" element={<LessonMaterialManagementPage />} />
          <Route path="/admin/exams" element={<QuizExamManagementPage />} />
          <Route path="/admin/analytics" element={<ResultsAnalyticsPage />} />
          <Route path="/admin/certificates" element={<CertificateManagementPage />} />
          <Route path="/admin/announcements" element={<AnnouncementsPage />} />
          <Route path="/admin/settings" element={<AdminSettingsRolesPage />} />

          {/* Not Found */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        <ToastContainer />
        </BrowserRouter>
      </MindmintProvider>
    </ErrorBoundary>
  );
};

export default App;
