import { LogOut, ShieldCheck } from 'lucide-react';
import { Link, Route, Routes, useNavigate } from 'react-router-dom';
import { MainLayout } from './components/layout';
import { Badge, Button, Card, CardContent, CardDescription, CardHeader, CardTitle } from './components/ui';
import { useAppDispatch, useAppSelector } from './hooks/redux';
import { DesignSystemPage } from './pages/DesignSystemPage';
import { HomePage } from './pages/HomePage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { UnauthorizedPage } from './pages/UnauthorizedPage';
import { ProtectedRoute, PublicOnlyRoute, RoleGuard, ROUTES } from './routes';
import { logout } from './store/authSlice';

interface PortalPageProps {
  badge: string;
  title: string;
  description: string;
  showSessionSummary?: boolean;
  guardLabel?: string;
}

function PortalViewPage({
  badge,
  title,
  description,
  showSessionSummary = false,
  guardLabel,
}: PortalPageProps) {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { user, isPreviewSession } = useAppSelector((state) => state.auth);

  const handleSignOut = () => {
    dispatch(logout());
    navigate(ROUTES.login);
  };

  return (
    <Card variant="surface" padding="lg" className="max-w-2xl mx-auto">
      <CardHeader divided>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Badge variant="brass" mono className="w-fit">
            {badge}
          </Badge>
          {guardLabel ? (
            <Badge variant="green" className="w-fit">
              <ShieldCheck className="h-3 w-3" aria-hidden="true" />
              {guardLabel}
            </Badge>
          ) : null}
        </div>
        <CardTitle className="text-3xl text-deep-library-green">{title}</CardTitle>
        <CardDescription className="text-ink-charcoal-muted">{description}</CardDescription>
      </CardHeader>

      <CardContent>
        {showSessionSummary && user ? (
          <div className="rounded-lg border border-parchment-border bg-warm-parchment/70 p-4 space-y-2 text-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-serif text-lg font-semibold text-deep-library-green">
                {user.fullName}
              </span>
              <div className="flex items-center gap-2">
                <Badge variant={user.role === 'instructor' ? 'burgundy' : 'green'}>
                  {user.role === 'instructor' ? 'Instructor' : 'Student'}
                </Badge>
                <Badge variant="outline" mono>
                  {user.scholarId}
                </Badge>
              </div>
            </div>
            <p className="text-xs text-ink-charcoal-muted">
              {user.email}
              {user.studyTrack ? ` · ${user.studyTrack}` : ''}
              {isPreviewSession ? ' · Local preview session' : ''}
            </p>
          </div>
        ) : null}

        {showSessionSummary ? (
          <div className="rounded-lg border border-parchment-border/80 bg-surface-container-warm p-3.5 space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-charcoal-subtle">
              Route Guard Shortcuts
            </p>
            <div className="flex flex-wrap gap-2">
              <Link to={ROUTES.studentDashboard}>
                <Button variant="outline" size="sm">
                  Student Desk
                </Button>
              </Link>
              <Link to={ROUTES.studentShelf}>
                <Button variant="outline" size="sm">
                  My Shelf
                </Button>
              </Link>
              <Link to={ROUTES.adminDashboard}>
                <Button variant="outline" size="sm">
                  Admin Portal
                </Button>
              </Link>
              <Link to={ROUTES.profile}>
                <Button variant="outline" size="sm">
                  Profile
                </Button>
              </Link>
            </div>
          </div>
        ) : null}

        <div className="flex flex-wrap gap-3 pt-2">
          <Link to={ROUTES.home}>
            <Button variant="primary">Return Home</Button>
          </Link>
          <Link to={ROUTES.uiKit}>
            <Button variant="outline">View UI Component Kit</Button>
          </Link>
          {showSessionSummary && user ? (
            <Button
              variant="danger-outline"
              leftIcon={<LogOut className="h-4 w-4" />}
              onClick={handleSignOut}
            >
              Sign Out
            </Button>
          ) : (
            <Link to={ROUTES.login}>
              <Button variant="secondary">Sign In</Button>
            </Link>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

export function App() {
  return (
    <Routes>
      {/* Guest-only Auth Pages (redirect signed-in users to their authorized portal) */}
      <Route element={<PublicOnlyRoute />}>
        <Route path={ROUTES.login} element={<LoginPage />} />
        <Route path={ROUTES.register} element={<RegisterPage />} />
      </Route>

      {/* Public Landing Route */}
      <Route element={<MainLayout maxWidth="full" />}>
        <Route path={ROUTES.home} element={<HomePage />} />
      </Route>

      {/* Public & Guarded Contained Pages inside MainLayout */}
      <Route element={<MainLayout maxWidth="contained" />}>
        <Route path={ROUTES.uiKit} element={<DesignSystemPage />} />
        <Route
          path={ROUTES.courses}
          element={
            <PortalViewPage
              badge="CATALOGUE"
              title="Explore Library Volumes"
              description="Curated academic courses across Software Engineering, Computer Science, Design Craft, and Artificial Intelligence will live here."
            />
          }
        />
        <Route
          path={ROUTES.about}
          element={
            <PortalViewPage
              badge="ABOUT MINDMINT"
              title="The Digital Academic Library"
              description="Designed as a calm, structured study hall for deep focus, chapter-by-chapter annotation, and verifiable academic credentials."
            />
          }
        />
        <Route
          path={ROUTES.verify}
          element={
            <PortalViewPage
              badge="CERTIFICATE REGISTRY"
              title="Verify Academic Certificate"
              description="Public verification desk for Mindmint parchment certificate identifiers."
            />
          }
        />
        <Route path={ROUTES.unauthorized} element={<UnauthorizedPage />} />

        {/* Authenticated Routes (accessible by both Student and Instructor) */}
        <Route element={<ProtectedRoute />}>
          <Route
            path={ROUTES.profile}
            element={
              <PortalViewPage
                badge="MEMBER PROFILE"
                title="Profile & Preferences"
                description="Manage your Mindmint borrower credentials, study preferences, and accessibility settings."
                showSessionSummary
                guardLabel="Protected Route"
              />
            }
          />

          {/* Student-Only Portal Routes */}
          <Route element={<RoleGuard allowedRoles={['student']} />}>
            <Route
              path={ROUTES.studentDashboard}
              element={
                <PortalViewPage
                  badge="STUDENT PORTAL"
                  title="Scholar Reading Desk"
                  description="Personal bookshelf, reading streaks, due slips, and lesson reading room portal."
                  showSessionSummary
                  guardLabel="Student Role Guard"
                />
              }
            />
            <Route
              path={ROUTES.studentShelf}
              element={
                <PortalViewPage
                  badge="MY SHELF"
                  title="Personal Bookshelf"
                  description="Your enrolled academic volumes, chapter bookmarks, and margin notes."
                  showSessionSummary
                  guardLabel="Student Role Guard"
                />
              }
            />
            <Route
              path={ROUTES.studentQuizzes}
              element={
                <PortalViewPage
                  badge="EXAMINATION DESK"
                  title="Quizzes & Timed Examinations"
                  description="Active chapter assessments, question navigator, and past review logs."
                  showSessionSummary
                  guardLabel="Student Role Guard"
                />
              }
            />
            <Route
              path={ROUTES.studentCertificates}
              element={
                <PortalViewPage
                  badge="CERTIFICATES"
                  title="Certificate Gallery"
                  description="Earned Mindmint parchment diplomas and upcoming course completions."
                  showSessionSummary
                  guardLabel="Student Role Guard"
                />
              }
            />
          </Route>

          {/* Instructor / Admin-Only Portal Routes */}
          <Route element={<RoleGuard allowedRoles={['instructor']} />}>
            <Route
              path={ROUTES.adminDashboard}
              element={
                <PortalViewPage
                  badge="ADMIN AUTHORITY"
                  title="Instructor & Library Administration"
                  description="Student directory, course curriculum builder, examination desk, and certificate registry."
                  showSessionSummary
                  guardLabel="Instructor Role Guard"
                />
              }
            />
            <Route
              path={ROUTES.adminCourses}
              element={
                <PortalViewPage
                  badge="LESSON STUDIO"
                  title="Course & Lesson Studio"
                  description="Author academic volumes, structure chapters, and publish downloadable materials."
                  showSessionSummary
                  guardLabel="Instructor Role Guard"
                />
              }
            />
            <Route
              path={ROUTES.adminStudents}
              element={
                <PortalViewPage
                  badge="SCHOLAR DIRECTORY"
                  title="Student Directory & Management"
                  description="Review enrolled scholars, course progress, and account statuses."
                  showSessionSummary
                  guardLabel="Instructor Role Guard"
                />
              }
            />
            <Route
              path={ROUTES.adminCertificates}
              element={
                <PortalViewPage
                  badge="CERTIFICATE REGISTRY"
                  title="Certificate Registry & Templates"
                  description="Issue, preview, and audit verified Mindmint completion certificates."
                  showSessionSummary
                  guardLabel="Instructor Role Guard"
                />
              }
            />
          </Route>
        </Route>

        <Route
          path="*"
          element={
            <PortalViewPage
              badge="404 · VOLUME NOT FOUND"
              title="This Shelf Is Empty"
              description="The library volume or route you requested could not be located."
            />
          }
        />
      </Route>
    </Routes>
  );
}

export default App;
