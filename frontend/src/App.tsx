import { LogOut } from 'lucide-react';
import { Link, Route, Routes, useNavigate } from 'react-router-dom';
import { MainLayout } from './components/layout';
import { Badge, Button, Card, CardContent, CardDescription, CardHeader, CardTitle } from './components/ui';
import { useAppDispatch, useAppSelector } from './hooks/redux';
import { DesignSystemPage } from './pages/DesignSystemPage';
import { HomePage } from './pages/HomePage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { logout } from './store/authSlice';

interface PlaceholderPageProps {
  badge: string;
  title: string;
  description: string;
  showSessionSummary?: boolean;
}

function PlaceholderPage({
  badge,
  title,
  description,
  showSessionSummary = false,
}: PlaceholderPageProps) {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { user, isPreviewSession } = useAppSelector((state) => state.auth);

  const handleSignOut = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <Card variant="surface" padding="lg" className="max-w-2xl mx-auto">
      <CardHeader divided>
        <Badge variant="brass" mono className="w-fit">
          {badge}
        </Badge>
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

        <div className="flex flex-wrap gap-3 pt-2">
          <Link to="/">
            <Button variant="primary">Return Home</Button>
          </Link>
          <Link to="/ui-kit">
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
            <Link to="/login">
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
      {/* Auth Pages with dedicated Deep Library Green canvas */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* Full-bleed hero landing route sharing Navbar & Footer */}
      <Route element={<MainLayout maxWidth="full" />}>
        <Route path="/" element={<HomePage />} />
      </Route>

      {/* Contained Warm Parchment pages inside MainLayout */}
      <Route element={<MainLayout maxWidth="contained" />}>
        <Route path="/ui-kit" element={<DesignSystemPage />} />
        <Route
          path="/courses"
          element={
            <PlaceholderPage
              badge="CATALOGUE"
              title="Explore Library Volumes"
              description="Curated academic courses across Software Engineering, Computer Science, Design Craft, and Artificial Intelligence will live here."
            />
          }
        />
        <Route
          path="/about"
          element={
            <PlaceholderPage
              badge="ABOUT MINDMINT"
              title="The Digital Academic Library"
              description="Designed as a calm, structured study hall for deep focus, chapter-by-chapter annotation, and verifiable academic credentials."
            />
          }
        />
        <Route
          path="/student"
          element={
            <PlaceholderPage
              badge="STUDENT PORTAL"
              title="Scholar Reading Desk"
              description="Personal bookshelf, reading streaks, due slips, and lesson reading room portal."
              showSessionSummary
            />
          }
        />
        <Route
          path="/admin"
          element={
            <PlaceholderPage
              badge="ADMIN AUTHORITY"
              title="Instructor & Library Administration"
              description="Student directory, course curriculum builder, examination desk, and certificate registry."
              showSessionSummary
            />
          }
        />
        <Route
          path="/verify"
          element={
            <PlaceholderPage
              badge="CERTIFICATE REGISTRY"
              title="Verify Academic Certificate"
              description="Public verification desk for Mindmint parchment certificate identifiers."
            />
          }
        />
        <Route
          path="*"
          element={
            <PlaceholderPage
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
