import { useEffect, useState, type FormEvent } from 'react';
import { AlertCircle, Check } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Button, Input, Select } from '../components/ui';
import { cn } from '../components/ui/cn';
import {
  AuthLayout,
  PasswordStrengthMeter,
  registerSchema,
  RoleSelector,
  validateWithSchema,
} from '../features/auth';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import { resolvePostAuthRedirect } from '../routes';
import { clearAuthError, registerUser } from '../store/authSlice';
import type { FieldErrors, UserRole } from '../types/auth';

type RegisterField =
  | 'fullName'
  | 'studyTrack'
  | 'email'
  | 'role'
  | 'password'
  | 'confirmPassword'
  | 'acceptTerms';

const STUDY_TRACKS = [
  { value: 'Computer Science', label: 'Computer Science' },
  { value: 'Software Engineering', label: 'Software Engineering' },
  { value: 'UI/UX Design Craft', label: 'UI/UX Design Craft' },
  { value: 'Artificial Intelligence', label: 'Artificial Intelligence' },
  { value: 'Cybersecurity', label: 'Cybersecurity' },
] as const;

/**
 * Mindmint Create Account page ("Create Your Library Card") with role selection,
 * field-level Zod validation, and a live 4-segment password strength meter.
 */
export function RegisterPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { status, error: serverError } = useAppSelector((state) => state.auth);

  const fromPath = (location.state as { from?: { pathname?: string } } | null)?.from?.pathname;

  const [fullName, setFullName] = useState('');
  const [studyTrack, setStudyTrack] = useState('Computer Science');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<UserRole>('student');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors<RegisterField>>({});

  const isLoading = status === 'loading';

  useEffect(() => {
    dispatch(clearAuthError());
  }, [dispatch]);

  const validateSingleField = (
    field: RegisterField,
    overrides?: Partial<{
      fullName: string;
      studyTrack: string;
      email: string;
      role: UserRole;
      password: string;
      confirmPassword: string;
      acceptTerms: boolean;
    }>,
  ) => {
    const result = validateWithSchema(registerSchema, {
      fullName,
      studyTrack,
      email,
      role,
      password,
      confirmPassword,
      acceptTerms,
      ...overrides,
    });

    setFieldErrors((prev) => ({
      ...prev,
      [field]: result.success ? undefined : result.errors[field],
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    dispatch(clearAuthError());

    const result = validateWithSchema(registerSchema, {
      fullName,
      studyTrack,
      email,
      role,
      password,
      confirmPassword,
      acceptTerms,
    });

    if (!result.success) {
      setFieldErrors(result.errors as FieldErrors<RegisterField>);
      return;
    }

    setFieldErrors({});
    const action = await dispatch(registerUser(result.data));
    if (registerUser.fulfilled.match(action)) {
      navigate(resolvePostAuthRedirect(fromPath, action.payload.user.role), { replace: true });
    }
  };

  return (
    <AuthLayout
      topLinkLabel="Already a member? Sign In"
      topLinkTo="/login"
      topLinkDirection="forward"
      footerNote="Mindmint Digital Library · Learn · Practice · Grow"
      maxWidth="md"
    >
      <div className="space-y-5">
        <div className="space-y-1.5">
          <h1 className="font-serif text-3xl font-semibold text-deep-library-green">
            Create Your Library Card
          </h1>
          <p className="text-sm text-ink-charcoal-muted">
            Join Mindmint to curate courses, track chapters, and earn certificates.
          </p>
        </div>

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
            label="Account Role"
            value={role}
            onChange={(nextRole) => {
              setRole(nextRole);
              if (fieldErrors.role) {
                validateSingleField('role', { role: nextRole });
              }
            }}
            error={fieldErrors.role}
            disabled={isLoading}
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Input
              label="Full Name"
              type="text"
              autoComplete="name"
              placeholder="Aarav Sharma"
              required
              value={fullName}
              onChange={(e) => {
                const nextName = e.target.value;
                setFullName(nextName);
                if (fieldErrors.fullName) {
                  validateSingleField('fullName', { fullName: nextName });
                }
              }}
              onBlur={() => validateSingleField('fullName')}
              error={fieldErrors.fullName}
              disabled={isLoading}
            />

            <Select
              label={role === 'instructor' ? 'Department / Track' : 'Primary Study Track'}
              optional
              value={studyTrack}
              onChange={(e) => setStudyTrack(e.target.value)}
              disabled={isLoading}
            >
              {STUDY_TRACKS.map((track) => (
                <option key={track.value} value={track.value}>
                  {track.label}
                </option>
              ))}
            </Select>
          </div>

          <Input
            label="Email Address"
            type="email"
            autoComplete="email"
            placeholder="aarav.sharma@mindmint.edu"
            required
            value={email}
            onChange={(e) => {
              const nextEmail = e.target.value;
              setEmail(nextEmail);
              if (fieldErrors.email) {
                validateSingleField('email', { email: nextEmail });
              }
            }}
            onBlur={() => validateSingleField('email')}
            error={fieldErrors.email}
            disabled={isLoading}
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Input
              label="Password"
              type="password"
              autoComplete="new-password"
              placeholder="Create password"
              required
              value={password}
              onChange={(e) => {
                const nextPassword = e.target.value;
                setPassword(nextPassword);
                if (fieldErrors.password) {
                  validateSingleField('password', { password: nextPassword });
                }
                if (fieldErrors.confirmPassword && confirmPassword) {
                  validateSingleField('confirmPassword', { password: nextPassword });
                }
              }}
              onBlur={() => validateSingleField('password')}
              error={fieldErrors.password}
              disabled={isLoading}
            />

            <Input
              label="Confirm Password"
              type="password"
              autoComplete="new-password"
              placeholder="Repeat password"
              required
              value={confirmPassword}
              onChange={(e) => {
                const nextConfirm = e.target.value;
                setConfirmPassword(nextConfirm);
                if (fieldErrors.confirmPassword) {
                  validateSingleField('confirmPassword', { confirmPassword: nextConfirm });
                }
              }}
              onBlur={() => validateSingleField('confirmPassword')}
              error={fieldErrors.confirmPassword}
              disabled={isLoading}
            />
          </div>

          <PasswordStrengthMeter password={password} />

          {/* Honor Code Checkbox */}
          <div className="space-y-1.5 pt-1">
            <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-ink-charcoal select-none">
              <span className="relative mt-0.5 inline-flex items-center justify-center">
                <input
                  type="checkbox"
                  checked={acceptTerms}
                  onChange={(e) => {
                    const checked = e.target.checked;
                    setAcceptTerms(checked);
                    if (fieldErrors.acceptTerms) {
                      validateSingleField('acceptTerms', { acceptTerms: checked });
                    }
                  }}
                  disabled={isLoading}
                  aria-invalid={Boolean(fieldErrors.acceptTerms) || undefined}
                  className="peer sr-only"
                />
                <span
                  aria-hidden="true"
                  className={cn(
                    'flex h-4 w-4 items-center justify-center rounded border transition-colors',
                    'peer-focus-visible:ring-2 peer-focus-visible:ring-antique-brass-gold peer-focus-visible:ring-offset-1',
                    acceptTerms
                      ? 'border-deep-library-green bg-deep-library-green text-surface-container'
                      : fieldErrors.acceptTerms
                        ? 'border-muted-burgundy bg-white'
                        : 'border-[#C8BA99] bg-white',
                  )}
                >
                  {acceptTerms ? <Check className="h-3 w-3 stroke-[2.5]" /> : null}
                </span>
              </span>
              <span>
                I agree to the Mindmint Honor Code, Terms of Study, and Academic Privacy Policy.
              </span>
            </label>

            {fieldErrors.acceptTerms ? (
              <p role="alert" className="text-xs font-medium text-muted-burgundy">
                {fieldErrors.acceptTerms}
              </p>
            ) : null}
          </div>

          <Button
            type="submit"
            variant="primary"
            size="lg"
            fullWidth
            isLoading={isLoading}
            loadingText="Issuing Library Card..."
          >
            {role === 'instructor' ? 'Create Instructor Account' : 'Create Student Account'}
          </Button>
        </form>

        <p className="border-t border-parchment-border pt-4 text-center text-xs text-ink-charcoal-muted">
          Already have a borrower card?{' '}
          <Link
            to="/login"
            className="font-semibold text-deep-library-green hover:text-espresso-brown hover:underline"
          >
            Sign In
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}

