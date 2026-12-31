import { Loader2 } from 'lucide-react';
import type { ReactNode } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { useAppSelector } from '../hooks/redux';
import { ROUTES } from './paths';

export interface ProtectedRouteProps {
  /** Optional wrapped element; defaults to React Router <Outlet /> */
  children?: ReactNode;
  /** Route to redirect unauthenticated visitors to (default: /login) */
  redirectTo?: string;
}

/**
 * Route guard ensuring only authenticated Mindmint scholars or instructors
 * can access protected views. Preserves the attempted path in `location.state.from`.
 */
export function ProtectedRoute({
  children,
  redirectTo = ROUTES.login,
}: ProtectedRouteProps) {
  const location = useLocation();
  const { user, token, status } = useAppSelector((state) => state.auth);

  if (status === 'loading' && !user) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center px-4 py-12">
        <Card variant="surface" padding="md" className="flex items-center gap-3">
          <Loader2 className="h-5 w-5 animate-spin text-deep-library-green" aria-hidden="true" />
          <span className="text-sm font-medium text-deep-library-green">
            Verifying your library credentials...
          </span>
        </Card>
      </div>
    );
  }

  if (!user || !token) {
    return <Navigate to={redirectTo} replace state={{ from: location }} />;
  }

  return children ? <>{children}</> : <Outlet />;
}

