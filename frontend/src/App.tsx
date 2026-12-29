import { Link, Route, Routes } from 'react-router-dom';
import { MainLayout } from './components/layout';
import { Badge, Button, Card, CardContent, CardDescription, CardHeader, CardTitle } from './components/ui';
import { DesignSystemPage } from './pages/DesignSystemPage';
import { HomePage } from './pages/HomePage';

interface PlaceholderPageProps {
  badge: string;
  title: string;
  description: string;
}

function PlaceholderPage({ badge, title, description }: PlaceholderPageProps) {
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
        <div className="flex flex-wrap gap-3 pt-2">
          <Link to="/">
            <Button variant="primary">Return Home</Button>
          </Link>
          <Link to="/ui-kit">
            <Button variant="outline">View UI Component Kit</Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}

export function App() {
  return (
    <Routes>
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
          path="/login"
          element={
            <PlaceholderPage
              badge="MEMBER ACCESS"
              title="Scholar Sign In"
              description="Borrower authentication and role-based portal redirection will connect here."
            />
          }
        />
        <Route
          path="/register"
          element={
            <PlaceholderPage
              badge="NEW BORROWER CARD"
              title="Create Your Library Card"
              description="Student registration and primary study track onboarding will live here."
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
            />
          }
        />
        <Route
          path="/admin"
          element={
            <PlaceholderPage
              badge="ADMIN AUTHORITY"
              title="Library Administration"
              description="Student directory, course curriculum builder, examination desk, and certificate registry."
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
