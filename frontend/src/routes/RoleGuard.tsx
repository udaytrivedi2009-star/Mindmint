import type { ReactNode } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAppSelector } from '../hooks/redux';
import { UnauthorizedPage } from '../pages/UnauthorizedPage';
import type { UserRole } from '../types/auth';
import { getDefaultPortalForRole, ROUTES } from './paths';

export interface RoleGuardProps {
  /** Permitted user roles for this route branch */
  allowedRoles: UserRole[];
  /** Optional wrapped element; defaults to React Router <Outlet /> */
  children?: ReactNode;
  /**
   * Controls behavior when an authenticated user lacks a permitted role:
   * - 'unauthorized' (default): renders the Mindmint 403 Restricted Archive view
   * - 'redirect': silently redirects to the user's authorized portal or `redirectTo`
   */
  fallbackMode?: 'unauthorized' | 'redirect';
  /** Custom redirect destination when fallbackMode="redirect" */
  redirectTo?: string;
}

/**
 * Role-based route guard enforcing `'student'` or `'instructor'` portal boundaries.
 * Unauthenticated visitors are redirected to Sign In with `location.state.from` preserved.
 */
export function RoleGuard({
  allowedRoles,
  children,
  fallbackMode = 'unauthorized',
  redirectTo,
}: RoleGuardProps) {
  const location = useLocation();
  const { user, token } = useAppSelector((state) => state.auth);

  if (!user || !token) {
    return <Navigate to={ROUTES.login} replace state={{ from: location }} />;
  }

  if (!allowedRoles.includes(user.role)) {
    if (fallbackMode === 'redirect') {
      return <Navigate to={redirectTo ?? getDefaultPortalForRole(user.role)} replace />;
    }

    return <UnauthorizedPage requiredRoles={allowedRoles} attemptedPath={location.pathname} />;
  }

  return children ? <>{children}</> : <Outlet />;
}

