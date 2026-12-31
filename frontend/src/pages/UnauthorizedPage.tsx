import { ArrowLeft, Home, LogOut, ShieldAlert } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '../components/ui';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import { getDefaultPortalForRole, ROUTES } from '../routes/paths';
import { logout } from '../store/authSlice';
import type { UserRole } from '../types/auth';

export interface UnauthorizedPageProps {
  requiredRoles?: UserRole[];
  attemptedPath?: string;
}

const ROLE_LABELS: Record<UserRole, string> = {
  student: 'Student',
  instructor: 'Instructor',
};

/**
 * Mindmint 403 Restricted Archive view shown when an authenticated user attempts
 * to open a portal restricted to another role.
 */
export function UnauthorizedPage({
  requiredRoles = ['instructor'],
  attemptedPath,
}: UnauthorizedPageProps) {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { user } = useAppSelector((state) => state.auth);

  const defaultPortal = user ? getDefaultPortalForRole(user.role) : ROUTES.home;
  const portalLabel = user?.role === 'instructor' ? 'Go to Admin Portal' : 'Go to Student Portal';

  const handleSwitchAccount = () => {
    dispatch(logout());
    navigate(ROUTES.login);
  };

  return (
    <div className="mx-auto max-w-xl py-8">
      <Card variant="burgundy" padding="lg">
        <CardHeader divided className="border-muted-burgundy/25">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Badge variant="burgundy" mono size="md">
              403 · RESTRICTED ARCHIVE
            </Badge>
            {user ? (
              <Badge variant="outline" mono>
                {user.scholarId}
              </Badge>
            ) : null}
          </div>

          <div className="mt-3 flex items-start gap-3">
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-muted-burgundy/15 text-muted-burgundy">
              <ShieldAlert className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <CardTitle className="text-2xl text-muted-burgundy">
                Portal Access Restricted
              </CardTitle>
              <CardDescription className="mt-1 text-ink-charcoal-muted">
                This reading wing requires{' '}
                <span className="font-semibold text-ink-charcoal">
                  {requiredRoles.map((r) => ROLE_LABELS[r]).join(' or ')}
                </span>{' '}
                authorization.
              </CardDescription>
            </div>
          </div>
        </CardHeader>

        <CardContent>
          <div className="rounded-lg border border-parchment-border bg-surface-container p-4 text-xs space-y-2">
            {attemptedPath ? (
              <p className="text-ink-charcoal-muted">
                Requested path:{' '}
                <code className="bg-warm-parchment text-ink-charcoal">{attemptedPath}</code>
              </p>
            ) : null}
            {user ? (
              <div className="flex flex-wrap items-center gap-2 text-ink-charcoal-muted">
                <span>Signed in as</span>
                <span className="font-semibold text-deep-library-green">{user.fullName}</span>
                <Badge variant={user.role === 'instructor' ? 'burgundy' : 'green'}>
                  {ROLE_LABELS[user.role]}
                </Badge>
              </div>
            ) : null}
          </div>
        </CardContent>

        <CardFooter divided className="border-muted-burgundy/20">
          <div className="flex flex-wrap gap-2.5">
            <Link to={defaultPortal}>
              <Button variant="primary" leftIcon={<ArrowLeft className="h-4 w-4" />}>
                {user ? portalLabel : 'Return to Library'}
              </Button>
            </Link>
            <Link to={ROUTES.home}>
              <Button variant="outline" leftIcon={<Home className="h-4 w-4" />}>
                Home
              </Button>
            </Link>
          </div>

          {user ? (
            <Button
              variant="danger-outline"
              size="sm"
              leftIcon={<LogOut className="h-3.5 w-3.5" />}
              onClick={handleSwitchAccount}
            >
              Switch Account
            </Button>
          ) : null}
        </CardFooter>
      </Card>
    </div>
  );
}

