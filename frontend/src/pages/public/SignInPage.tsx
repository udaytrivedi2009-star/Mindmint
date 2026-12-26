import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  AlertCircle,
  Eye,
  EyeOff,
  GraduationCap,
  Loader2,
  ShieldCheck,
} from 'lucide-react';
import { BrandMark } from '../../components/ui/BrandMark';
import { Modal } from '../../components/ui/Modal';
import { useMindmint } from '../../context/MindmintContext';

const signInSchema = z.object({
  email: z.string().email('Please enter a valid academic or personal email.'),
  password: z.string().min(4, 'Password must be at least 4 characters.'),
  remember: z.boolean().optional(),
});

type SignInValues = z.infer<typeof signInSchema>;
type LoginRole = 'student' | 'admin';

export const SignInPage: React.FC = () => {
  const [selectedRole, setSelectedRole] = useState<LoginRole>('student');
  const [showPassword, setShowPassword] = useState(false);
  const [forgotOpen, setForgotOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();
  const { signInDemo, notify } = useMindmint();

  const {
    register,
    setValue,
    handleSubmit,
    formState: { errors },
  } = useForm<SignInValues>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: 'aarav.sharma@mindmint.edu',
      password: 'demo-password',
      remember: true,
    },
  });

  const handleRoleSwitch = (role: LoginRole) => {
    setSelectedRole(role);
    setValue(
      'email',
      role === 'admin' ? 'meera.kulkarni@mindmint.edu' : 'aarav.sharma@mindmint.edu',
      { shouldValidate: true }
    );
  };

  const onSubmit = (values: SignInValues) => {
    setSubmitting(true);
    const isAdmin =
      selectedRole === 'admin' ||
      values.email.toLowerCase().includes('admin') ||
      values.email.toLowerCase().includes('meera');
    window.setTimeout(() => {
      setSubmitting(false);
      signInDemo(
        isAdmin ? 'admin' : 'student',
        isAdmin ? 'Dr. Meera Kulkarni' : 'Aarav Sharma'
      );
      navigate(isAdmin ? '/admin/dashboard' : '/student/dashboard');
    }, 450);
  };

  const firstError = errors.email?.message || errors.password?.message;

  return (
    <div className="bg-deep-library-green library-pattern text-on-deep-library-green font-body min-h-screen flex flex-col justify-between">
      <header className="max-w-7xl w-full mx-auto px-gutter-lg py-gutter-lg flex items-center justify-between gap-4">
        <BrandMark to="/" />
        <Link
          to="/"
          className="font-label text-label-lg text-warm-parchment hover:text-antique-brass-gold"
        >
          ← Back to Library Home
        </Link>
      </header>

      <main className="flex-1 flex items-center justify-center px-gutter-md py-gutter-xl">
        <div className="w-full max-w-lg bg-warm-parchment text-ink-charcoal rounded-lg border-2 border-antique-brass-gold shadow-lg p-gutter-lg md:p-gutter-xl">
          <div className="text-center border-b border-outline-variant pb-gutter-md mb-gutter-lg">
            <img
              src="/assets/stitch-8e060cc22b.jpg"
              alt="Mindmint"
              className="w-16 h-16 mx-auto rounded object-cover border border-antique-brass-gold mb-gutter-sm"
            />
            <h1 className="font-headline text-headline-lg text-deep-library-green">Welcome Back</h1>
            <p className="font-body text-body-md text-muted mt-gutter-xs">
              {selectedRole === 'admin'
                ? 'Sign in as an Administrator to manage courses, students, and credentials.'
                : 'Sign in as a Scholar to open your reading shelf and resume study.'}
            </p>
          </div>

          {/* Large Role Selector: Student Login vs Admin Login */}
          <div
            role="tablist"
            aria-label="Select portal login type"
            className="grid grid-cols-2 gap-gutter-sm mb-gutter-lg"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedRole === 'student'}
              onClick={() => handleRoleSwitch('student')}
              className={`flex items-center justify-center gap-gutter-sm p-gutter-md rounded-lg border-2 transition-colors text-left ${
                selectedRole === 'student'
                  ? 'bg-deep-library-green text-on-deep-library-green border-antique-brass-gold shadow-sm'
                  : 'bg-surface-container text-deep-library-green border-outline-variant hover:border-antique-brass-gold'
              }`}
            >
              <GraduationCap className="w-5 h-5 shrink-0" />
              <div>
                <span className="font-label text-label-lg block leading-tight">
                  Student Login
                </span>
                <span
                  className={`font-body text-body-sm block ${
                    selectedRole === 'student' ? 'text-warm-parchment/80' : 'text-muted'
                  }`}
                >
                  Scholar Portal
                </span>
              </div>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={selectedRole === 'admin'}
              onClick={() => handleRoleSwitch('admin')}
              className={`flex items-center justify-center gap-gutter-sm p-gutter-md rounded-lg border-2 transition-colors text-left ${
                selectedRole === 'admin'
                  ? 'bg-muted-burgundy text-on-muted-burgundy border-antique-brass-gold shadow-sm'
                  : 'bg-surface-container text-muted-burgundy border-outline-variant hover:border-antique-brass-gold'
              }`}
            >
              <ShieldCheck className="w-5 h-5 shrink-0" />
              <div>
                <span className="font-label text-label-lg block leading-tight">Admin Login</span>
                <span
                  className={`font-body text-body-sm block ${
                    selectedRole === 'admin' ? 'text-warm-parchment/80' : 'text-muted'
                  }`}
                >
                  Academic Authority
                </span>
              </div>
            </button>
          </div>

          {firstError && (
            <div
              role="alert"
              className="mb-gutter-md p-gutter-sm rounded bg-muted-burgundy/10 border border-muted-burgundy text-muted-burgundy font-body text-body-sm flex items-center gap-gutter-xs"
            >
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{firstError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-gutter-md" noValidate>
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-deep-library-green">
                {selectedRole === 'admin' ? 'Administrator Email' : 'Student Email Address'}
              </span>
              <input
                type="email"
                autoComplete="email"
                placeholder={
                  selectedRole === 'admin' ? 'admin@mindmint.edu' : 'you@mindmint.edu'
                }
                aria-invalid={Boolean(errors.email)}
                {...register('email')}
                className={`w-full min-h-[48px] px-gutter-md py-gutter-sm rounded bg-surface-container-high text-ink-charcoal border focus:ring-1 font-body text-body-lg ${
                  errors.email
                    ? 'border-muted-burgundy focus:border-muted-burgundy focus:ring-muted-burgundy'
                    : 'border-outline-variant focus:border-deep-library-green focus:ring-deep-library-green'
                }`}
              />
              {errors.email && (
                <span className="font-body text-body-sm text-muted-burgundy">
                  {errors.email.message}
                </span>
              )}
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-deep-library-green">Password</span>
              <div className="relative flex items-center">
                <input
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  aria-invalid={Boolean(errors.password)}
                  {...register('password')}
                  className={`w-full min-h-[48px] pl-gutter-md pr-12 py-gutter-sm rounded bg-surface-container-high text-ink-charcoal border focus:ring-1 font-body text-body-lg ${
                    errors.password
                      ? 'border-muted-burgundy focus:border-muted-burgundy focus:ring-muted-burgundy'
                      : 'border-outline-variant focus:border-deep-library-green focus:ring-deep-library-green'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-gutter-sm text-muted hover:text-deep-library-green p-1.5"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              {errors.password && (
                <span className="font-body text-body-sm text-muted-burgundy">
                  {errors.password.message}
                </span>
              )}
            </label>

            <div className="flex items-center justify-between gap-gutter-sm">
              <label className="inline-flex items-center gap-gutter-xs cursor-pointer">
                <input
                  type="checkbox"
                  {...register('remember')}
                  className="rounded border-outline-variant text-deep-library-green focus:ring-deep-library-green"
                />
                <span className="font-body text-body-sm text-ink-charcoal">Remember me</span>
              </label>
              <button
                type="button"
                onClick={() => setForgotOpen(true)}
                className="font-label text-label-md text-muted-burgundy hover:underline"
              >
                Forgot password?
              </button>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full min-h-[48px] rounded bg-antique-brass-gold text-on-antique-brass-gold border border-espresso-brown/30 font-label text-title-md hover:opacity-90 transition-opacity mt-gutter-xs inline-flex items-center justify-center gap-2 disabled:opacity-60 shadow-sm"
            >
              {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
              <span>
                {submitting
                  ? 'Opening Portal...'
                  : selectedRole === 'admin'
                    ? 'Sign In to Admin Portal'
                    : 'Sign In to Student Portal'}
              </span>
            </button>
          </form>

          <p className="mt-gutter-sm font-body text-body-sm text-muted text-center">
            Frontend simulation only — no real account credentials are transmitted.
          </p>

          <div className="mt-gutter-lg pt-gutter-md border-t border-outline-variant flex flex-col gap-gutter-md text-center">
            <p className="font-body text-body-md text-muted">
              New to Mindmint?{' '}
              <Link
                to="/create-account"
                className="font-label text-label-lg text-deep-library-green hover:underline"
              >
                Create a student account
              </Link>
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
              <Link
                to="/student/dashboard"
                onClick={() => signInDemo('student', 'Aarav Sharma')}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-gutter-md py-gutter-xs rounded border border-deep-library-green bg-deep-library-green text-on-deep-library-green font-label text-label-md hover:bg-surface-dark transition-colors"
              >
                <GraduationCap className="w-4 h-4" />
                <span>Direct Student Portal →</span>
              </Link>
              <Link
                to="/admin/dashboard"
                onClick={() => signInDemo('admin', 'Dr. Meera Kulkarni')}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-gutter-md py-gutter-xs rounded border border-muted-burgundy bg-muted-burgundy text-on-muted-burgundy font-label text-label-md hover:opacity-90 transition-opacity"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Direct Admin Portal →</span>
              </Link>
            </div>
          </div>
        </div>
      </main>

      <footer className="text-center py-gutter-md font-body text-body-sm text-warm-parchment/70">
        Mindmint Digital Library · Academic Integrity &amp; Scholar Privacy
      </footer>

      <Modal
        open={forgotOpen}
        onClose={() => setForgotOpen(false)}
        title="Password Reset (Demo Mode)"
        maxWidthClass="max-w-md"
      >
        <p className="font-body text-body-md text-ink-charcoal">
          In this frontend-only demonstration, no email delivery service is connected. Select{' '}
          <strong>Student Login</strong> or <strong>Admin Login</strong> above and submit with any
          4+ character password, or use the direct portal buttons.
        </p>
        <div className="flex justify-end gap-gutter-sm">
          <button
            type="button"
            onClick={() => {
              setForgotOpen(false);
              notify('Use any 4+ character demo password to explore Mindmint.', 'info');
            }}
            className="px-gutter-lg py-gutter-xs min-h-[40px] rounded bg-deep-library-green text-on-deep-library-green font-label text-label-lg"
          >
            Understood
          </button>
        </div>
      </Modal>
    </div>
  );
};
