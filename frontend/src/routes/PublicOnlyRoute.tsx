import type { ReactNode } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { resolvePostAuthRedirect } from './paths';

export interface PublicOnlyRouteProps {
  /** Optional wrapped element; defaults to React Router <Outlet /> */
  children?: ReactNode;
}

interface LocationState {
  from?: { pathname?: string };
}

/**
 * Guest route guard for Sign In and Create Account pages.
 * Redirects already authenticated users to their authorized portal (or safe `from` path).
 */
export function PublicOnlyRoute({ children }: PublicOnlyRouteProps) {
  const location = useLocation();
  const { isAuthenticated, user } = useAuth();

  if (isAuthenticated && user) {
    const state = location.state as LocationState | null;
    const destination = resolvePostAuthRedirect(state?.from?.pathname, user.role);
    return <Navigate to={destination} replace />;
  }

  return children ? <>{children}</> : <Outlet />;
}
