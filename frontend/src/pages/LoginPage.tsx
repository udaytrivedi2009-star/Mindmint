import { useEffect, useState, type FormEvent } from 'react';
import { AlertCircle, ArrowRight, BookOpen, Check, Info } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Button, Input } from '../components/ui';
import { cn } from '../components/ui/cn';
import {
  AuthLayout,
  loginSchema,
  RoleSelector,
  validateWithSchema,
} from '../features/auth';
import { useAuth } from '../hooks/useAuth';
import { resolvePostAuthRedirect } from '../routes';
import type { FieldErrors, UserRole } from '../types/auth';

type LoginField = 'email' | 'password' | 'role';

/**
 * Mindmint Sign In page featuring role choice (Student / Instructor),
 * field-level Zod validation, password visibility toggle, and portal links.
 */
export function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const {
    login,
    isLoading,
    error: serverError,
    sessionNotice,
    clearError,
    clearSessionNotice,
  } = useAuth();

  const fromPath = (location.state as { from?: { pathname?: string } } | null)?.from?.pathname;
  const initialRole: UserRole = fromPath?.startsWith('/admin') ? 'instructor' : 'student';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>(initialRole);
  const [rememberMe, setRememberMe] = useState(true);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors<LoginField>>({});
  const [showResetHint, setShowResetHint] = useState(false);

  useEffect(() => {
    clearError();
  }, [clearError]);

  const validateSingleField = (
    field: LoginField,
    nextValues: { email: string; password: string; role: UserRole },
  ) => {
    const result = validateWithSchema(loginSchema, {
      ...nextValues,
      rememberMe,
    });

    setFieldErrors((prev) => ({
      ...prev,
      [field]: result.success ? undefined : result.errors[field],
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    clearError();
    clearSessionNotice();

    const result = validateWithSchema(loginSchema, {
      email,
      password,
      role,
      rememberMe,
    });

    if (!result.success) {
      setFieldErrors(result.errors as FieldErrors<LoginField>);
      return;
    }

    setFieldErrors({});
    try {
      const response = await login(result.data);
      navigate(resolvePostAuthRedirect(fromPath, response.user.role), { replace: true });
    } catch {
      // Error state is managed by AuthContext / authSlice
    }
  };

  return (
    <AuthLayout
      topLinkLabel="Back to Library Home"
      topLinkTo="/"
      topLinkDirection="back"
      footerNote="Mindmint Digital Library · Academic Integrity & Scholar Privacy"
      maxWidth="sm"
    >
      <div className="space-y-6">
        {/* Card Header & Crest */}
        <div className="text-center space-y-2.5">
          <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-xl border border-antique-brass-gold/55 bg-warm-parchment text-deep-library-green shadow-sm">
            <BookOpen className="h-6 w-6" aria-hidden="true" />
          </div>
          <h1 className="font-serif text-3xl font-semibold text-deep-library-green">
            Welcome Back
          </h1>
          <p className="text-sm text-ink-charcoal-muted">
            Sign in to open your reading shelf and resume study.
          </p>
        </div>

        {/* Session Expired / Unauthorized Notice */}
        {sessionNotice && !serverError ? (
          <div
            role="status"
            className="flex items-start gap-2.5 rounded-lg border border-muted-burgundy/40 bg-[#FBF3F4] px-3.5 py-2.5 text-xs font-medium text-muted-burgundy"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{sessionNotice}</span>
          </div>
        ) : null}

        {/* Redirected Route Hint */}
        {fromPath && !serverError && !sessionNotice ? (
          <div className="flex items-start gap-2 rounded-lg border border-antique-brass-gold/45 bg-warm-parchment/80 px-3.5 py-2.5 text-xs text-deep-library-green">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-antique-brass-gold-hover" aria-hidden="true" />
            <span>
              Sign in to continue to{' '}
              <code className="bg-surface-container text-ink-charcoal">{fromPath}</code>.
            </span>
          </div>
        ) : null}

        {/* Server / Auth Error Banner */}
        {serverError ? (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-lg border border-muted-burgundy/40 bg-[#FBF3F4] px-3.5 py-2.5 text-xs font-medium text-muted-burgundy"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{serverError}</span>
          </div>
        ) : null}

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <RoleSelector
            label="Sign In As"
            value={role}
            onChange={(nextRole) => {
              setRole(nextRole);
              if (fieldErrors.role) {
                validateSingleField('role', { email, password, role: nextRole });
              }
            }}
            error={fieldErrors.role}
            disabled={isLoading}
          />

          <Input
            label="Email address"
            type="email"
            autoComplete="email"
            placeholder="aarav.sharma@mindmint.edu"
            required
            value={email}
            onChange={(e) => {
              const nextEmail = e.target.value;
              setEmail(nextEmail);
              if (fieldErrors.email) {
                validateSingleField('email', { email: nextEmail, password, role });
              }
            }}
            onBlur={() => validateSingleField('email', { email, password, role })}
            error={fieldErrors.email}
            disabled={isLoading}
          />

          <Input
            label="Password"
            type="password"
            autoComplete="current-password"
            placeholder="Enter your password"
            required
            value={password}
            onChange={(e) => {
              const nextPassword = e.target.value;
              setPassword(nextPassword);
              if (fieldErrors.password) {
                validateSingleField('password', { email, password: nextPassword, role });
              }
            }}
            onBlur={() => validateSingleField('password', { email, password, role })}
            error={fieldErrors.password}
            disabled={isLoading}
          />

          {/* Remember Me & Forgot Password */}
          <div className="flex items-center justify-between gap-3 pt-0.5">
            <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-ink-charcoal select-none">
              <span className="relative inline-flex items-center justify-center">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  disabled={isLoading}
                  className="peer sr-only"
                />
                <span
                  aria-hidden="true"
                  className={cn(
                    'flex h-4 w-4 items-center justify-center rounded border transition-colors',
                    'peer-focus-visible:ring-2 peer-focus-visible:ring-antique-brass-gold peer-focus-visible:ring-offset-1',
                    rememberMe
                      ? 'border-deep-library-green bg-deep-library-green text-surface-container'
                      : 'border-[#C8BA99] bg-white',
                  )}
                >
                  {rememberMe ? <Check className="h-3 w-3 stroke-[2.5]" /> : null}
                </span>
              </span>
              <span>Remember me</span>
            </label>

            <button
              type="button"
              onClick={() => setShowResetHint((prev) => !prev)}
              className="text-xs font-semibold text-muted-burgundy transition-colors hover:text-muted-burgundy-dark hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-antique-brass-gold rounded"
            >
              Forgot password?
            </button>
          </div>

          {showResetHint ? (
            <div className="flex items-start gap-2 rounded-lg border border-parchment-border bg-warm-parchment/70 px-3 py-2 text-xs text-ink-charcoal-muted">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-deep-library-green" aria-hidden="true" />
              <span>
                Contact your Mindmint library desk or administrator to reset your academic
                borrower credentials.
              </span>
            </div>
          ) : null}

          <Button
            type="submit"
            variant="primary"
            size="lg"
            fullWidth
            isLoading={isLoading}
            loadingText="Opening Reading Shelf..."
          >
            {role === 'instructor' ? 'Sign In as Instructor' : 'Sign In'}
          </Button>
        </form>

        {/* Footer Links */}
        <div className="space-y-3 border-t border-parchment-border pt-5 text-center text-xs">
          <p className="text-ink-charcoal-muted">
            New to Mindmint?{' '}
            <Link
              to="/register"
              className="font-semibold text-deep-library-green hover:text-espresso-brown hover:underline"
            >
              Create a borrower account
            </Link>
          </p>

          <div className="flex items-center justify-center gap-3 text-xs font-medium">
            <Link
              to="/student"
              className="inline-flex items-center gap-1 text-deep-library-green hover:text-antique-brass-gold-hover"
            >
              <span>Enter Student Portal</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <span className="text-parchment-border" aria-hidden="true">
              |
            </span>
            <Link
              to="/admin"
              className="inline-flex items-center gap-1 text-muted-burgundy hover:text-muted-burgundy-dark"
            >
              <span>Admin Portal</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </AuthLayout>
  );
}

