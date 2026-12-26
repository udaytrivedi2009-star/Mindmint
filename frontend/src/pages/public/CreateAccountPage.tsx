import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { AlertCircle, CheckCircle2, Eye, EyeOff } from 'lucide-react';
import { BrandMark } from '../../components/ui/BrandMark';
import { useMindmint } from '../../context/MindmintContext';

const createAccountSchema = z
  .object({
    fullName: z.string().min(2, 'Please enter your full name (at least 2 characters).'),
    track: z.string().optional(),
    email: z.string().email('Please enter a valid academic or personal email.'),
    password: z.string().min(6, 'Password must be at least 6 characters.'),
    confirmPassword: z.string().min(6, 'Please confirm your password.'),
    acceptTerms: z.boolean().refine((v) => v === true, {
      message: 'Please accept the Mindmint Honor Code to continue.',
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ['confirmPassword'],
    message: 'Passwords do not match.',
  });

type CreateAccountValues = z.infer<typeof createAccountSchema>;

export const CreateAccountPage: React.FC = () => {
  const [showPw, setShowPw] = useState(false);
  const [showPw2, setShowPw2] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const navigate = useNavigate();
  const { createDemoAccount } = useMindmint();

  const {
    register,
    watch,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateAccountValues>({
    resolver: zodResolver(createAccountSchema),
    defaultValues: {
      fullName: '',
      track: 'Computer Science',
      email: '',
      password: '',
      confirmPassword: '',
      acceptTerms: true,
    },
  });

  const passwordVal = watch('password') || '';
  const strength =
    passwordVal.length >= 10
      ? { label: 'Very Strong', bars: 4, tone: 'text-deep-library-green' }
      : passwordVal.length >= 6
        ? { label: 'Good', bars: 3, tone: 'text-deep-library-green' }
        : passwordVal.length > 0
          ? { label: 'Needs 6+ characters', bars: 1, tone: 'text-muted-burgundy' }
          : { label: 'Enter password', bars: 0, tone: 'text-muted' };

  const onSubmit = (values: CreateAccountValues) => {
    setSubmitted(true);
    createDemoAccount(values.fullName.trim() || 'Aarav Sharma', values.email.trim(), values.track);
    window.setTimeout(() => {
      navigate('/student/dashboard');
    }, 650);
  };

  const firstError =
    errors.fullName?.message ||
    errors.email?.message ||
    errors.password?.message ||
    errors.confirmPassword?.message ||
    errors.acceptTerms?.message;

  return (
    <div className="bg-deep-library-green library-pattern text-on-deep-library-green font-body min-h-screen flex flex-col justify-between">
      <header className="max-w-7xl w-full mx-auto px-gutter-lg py-gutter-lg flex items-center justify-between gap-4">
        <BrandMark to="/" />
        <Link
          to="/sign-in"
          className="font-label text-label-lg text-warm-parchment hover:text-antique-brass-gold"
        >
          Already a member? Sign In →
        </Link>
      </header>

      <main className="flex-1 flex items-center justify-center px-gutter-md py-gutter-lg">
        <div className="w-full max-w-lg bg-warm-parchment text-ink-charcoal rounded-lg border-2 border-antique-brass-gold shadow-lg p-gutter-xl">
          <div className="border-b border-outline-variant pb-gutter-md mb-gutter-lg">
            <h1 className="font-headline text-headline-lg text-deep-library-green">
              Create Your Library Card
            </h1>
            <p className="font-body text-body-md text-muted mt-gutter-xs">
              Join Mindmint to curate courses, track chapters, and earn certificates.
            </p>
          </div>

          {submitted && (
            <div
              role="status"
              className="mb-gutter-md p-gutter-sm rounded bg-deep-library-green text-on-deep-library-green font-body text-body-sm flex items-center gap-gutter-xs"
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Demo library card created! Opening your Student Dashboard...</span>
            </div>
          )}

          {firstError && !submitted && (
            <div
              role="alert"
              className="mb-gutter-md p-gutter-sm rounded bg-muted-burgundy/10 border border-muted-burgundy text-muted-burgundy font-body text-body-sm flex items-center gap-gutter-xs"
            >
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{firstError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-gutter-md" noValidate>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-deep-library-green">Full Name</span>
                <input
                  type="text"
                  autoComplete="name"
                  placeholder="Aarav Sharma"
                  aria-invalid={Boolean(errors.fullName)}
                  {...register('fullName')}
                  className={`w-full min-h-[44px] px-gutter-md py-gutter-sm rounded bg-surface-container-high text-ink-charcoal border font-body text-body-md ${
                    errors.fullName
                      ? 'border-muted-burgundy focus:border-muted-burgundy'
                      : 'border-outline-variant focus:border-deep-library-green'
                  }`}
                />
                {errors.fullName && (
                  <span className="font-body text-body-sm text-muted-burgundy">
                    {errors.fullName.message}
                  </span>
                )}
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-deep-library-green">
                  Primary Study Track <span className="text-muted font-normal">(Optional)</span>
                </span>
                <select
                  {...register('track')}
                  className="w-full min-h-[44px] px-gutter-md py-gutter-sm rounded bg-surface-container-high text-ink-charcoal border border-outline-variant focus:border-deep-library-green font-body text-body-md"
                >
                  <option value="Computer Science">Computer Science</option>
                  <option value="UI/UX Design">UI/UX Design</option>
                  <option value="Machine Learning">Machine Learning</option>
                  <option value="Cybersecurity">Cybersecurity</option>
                </select>
              </label>
            </div>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-deep-library-green">
                Email Address
              </span>
              <input
                type="email"
                autoComplete="email"
                placeholder="aarav.sharma@mindmint.edu"
                aria-invalid={Boolean(errors.email)}
                {...register('email')}
                className={`w-full min-h-[44px] px-gutter-md py-gutter-sm rounded bg-surface-container-high text-ink-charcoal border font-body text-body-md ${
                  errors.email
                    ? 'border-muted-burgundy focus:border-muted-burgundy'
                    : 'border-outline-variant focus:border-deep-library-green'
                }`}
              />
              {errors.email && (
                <span className="font-body text-body-sm text-muted-burgundy">
                  {errors.email.message}
                </span>
              )}
            </label>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-deep-library-green">Password</span>
                <div className="relative flex items-center">
                  <input
                    type={showPw ? 'text' : 'password'}
                    autoComplete="new-password"
                    placeholder="Create password"
                    aria-invalid={Boolean(errors.password)}
                    {...register('password')}
                    className={`w-full min-h-[44px] pl-gutter-md pr-10 py-gutter-sm rounded bg-surface-container-high text-ink-charcoal border font-body text-body-md ${
                      errors.password
                        ? 'border-muted-burgundy focus:border-muted-burgundy'
                        : 'border-outline-variant focus:border-deep-library-green'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPw((v) => !v)}
                    aria-label={showPw ? 'Hide password' : 'Show password'}
                    className="absolute right-2 text-muted hover:text-deep-library-green p-1"
                  >
                    {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {errors.password && (
                  <span className="font-body text-body-sm text-muted-burgundy">
                    {errors.password.message}
                  </span>
                )}
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-deep-library-green">
                  Confirm Password
                </span>
                <div className="relative flex items-center">
                  <input
                    type={showPw2 ? 'text' : 'password'}
                    autoComplete="new-password"
                    placeholder="Repeat password"
                    aria-invalid={Boolean(errors.confirmPassword)}
                    {...register('confirmPassword')}
                    className={`w-full min-h-[44px] pl-gutter-md pr-10 py-gutter-sm rounded bg-surface-container-high text-ink-charcoal border font-body text-body-md ${
                      errors.confirmPassword
                        ? 'border-muted-burgundy focus:border-muted-burgundy'
                        : 'border-outline-variant focus:border-deep-library-green'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPw2((v) => !v)}
                    aria-label={showPw2 ? 'Hide confirm password' : 'Show confirm password'}
                    className="absolute right-2 text-muted hover:text-deep-library-green p-1"
                  >
                    {showPw2 ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {errors.confirmPassword && (
                  <span className="font-body text-body-sm text-muted-burgundy">
                    {errors.confirmPassword.message}
                  </span>
                )}
              </label>
            </div>

            {/* Password Strength Indicator */}
            <div className="flex flex-col gap-gutter-xs">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-sm text-muted">Password Strength</span>
                <span className={`font-label text-label-sm ${strength.tone}`}>{strength.label}</span>
              </div>
              <div className="grid grid-cols-4 gap-gutter-xs h-1.5">
                {[1, 2, 3, 4].map((idx) => (
                  <div
                    key={idx}
                    className={`rounded-full ${
                      idx <= strength.bars
                        ? strength.bars === 1
                          ? 'bg-muted-burgundy'
                          : idx === 3 && strength.bars === 3
                            ? 'bg-antique-brass-gold'
                            : 'bg-deep-library-green'
                        : 'bg-outline-variant'
                    }`}
                  />
                ))}
              </div>
            </div>

            <label className="inline-flex items-start gap-gutter-sm cursor-pointer">
              <input
                type="checkbox"
                {...register('acceptTerms')}
                className="mt-1 rounded border-outline-variant text-deep-library-green focus:ring-deep-library-green"
              />
              <span className="font-body text-body-sm text-ink-charcoal">
                I agree to the Mindmint Honor Code, Terms of Study, and Academic Privacy Policy.
              </span>
            </label>

            <button
              type="submit"
              className="w-full min-h-[44px] rounded bg-antique-brass-gold text-on-antique-brass-gold border border-espresso-brown/30 font-label text-label-lg hover:opacity-90 transition-opacity"
            >
              Create Student Account
            </button>
          </form>

          <p className="mt-gutter-lg text-center font-body text-body-sm text-muted">
            Already have a borrower card?{' '}
            <Link
              to="/sign-in"
              className="font-label text-label-md text-deep-library-green hover:underline"
            >
              Sign In
            </Link>
          </p>
        </div>
      </main>

      <footer className="text-center py-gutter-md font-body text-body-sm text-warm-parchment/70">
        Mindmint Digital Library · Learn · Practice · Grow
      </footer>
    </div>
  );
};
