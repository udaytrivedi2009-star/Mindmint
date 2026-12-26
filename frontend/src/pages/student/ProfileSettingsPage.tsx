import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CheckCircle2 } from 'lucide-react';
import { StudentLayout } from '../../layouts/StudentLayout';
import { useMindmint } from '../../context/MindmintContext';

const profileSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  email: z.string().email('Please provide a valid email address.'),
  interests: z.string().min(2, 'Please list at least one learning interest.'),
  background: z.string().min(2, 'Please enter your educational background.'),
  weeklyGoalHours: z.coerce.number().min(1).max(40),
  reminderEmails: z.boolean(),
  highContrastReading: z.boolean(),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

export const ProfileSettingsPage: React.FC = () => {
  const { studentProfile, updateStudentProfile } = useMindmint();
  const [savedBanner, setSavedBanner] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: studentProfile.name,
      email: studentProfile.email,
      interests: studentProfile.interests,
      background: studentProfile.background,
      weeklyGoalHours: studentProfile.weeklyGoalHours,
      reminderEmails: studentProfile.reminderEmails,
      highContrastReading: studentProfile.highContrastReading,
    },
  });

  const onSubmit = (values: ProfileFormValues) => {
    updateStudentProfile(values);
    setSavedBanner(true);
  };

  return (
    <StudentLayout
      headerTitle="Student Profile & Settings"
      headerRightSlot={
        <span className="font-mono text-mono-sm text-muted">{studentProfile.id}</span>
      }
    >
      <div className="p-gutter-lg lg:p-gutter-xl max-w-4xl w-full mx-auto flex flex-col gap-gutter-xl">
        {savedBanner && (
          <div
            role="status"
            className="p-gutter-md rounded bg-deep-library-green text-on-deep-library-green border border-antique-brass-gold flex items-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4 shrink-0 text-antique-brass-gold" />
            <span>Profile and reading preferences saved in local demo state.</span>
          </div>
        )}

        <section className="bg-surface-container border border-outline-variant rounded-lg p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg">
          <div className="flex flex-wrap items-center gap-gutter-lg border-b border-outline-variant pb-gutter-lg">
            <img
              src={studentProfile.avatar}
              alt={studentProfile.name}
              className="w-20 h-20 rounded-full object-cover border-2 border-antique-brass-gold"
            />
            <div>
              <h2 className="font-headline text-headline-md text-deep-library-green">
                {studentProfile.name}
              </h2>
              <p className="font-body text-body-md text-muted">
                {studentProfile.email} · Member since {studentProfile.memberSince}
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-gutter-md" noValidate>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-deep-library-green">Full Name</span>
                <input
                  type="text"
                  {...register('name')}
                  className="min-h-[44px] px-gutter-md rounded bg-surface-container-high border border-outline-variant font-body text-body-md"
                />
                {errors.name && (
                  <span className="font-body text-body-sm text-muted-burgundy">
                    {errors.name.message}
                  </span>
                )}
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-deep-library-green">
                  Email Address
                </span>
                <input
                  type="email"
                  {...register('email')}
                  className="min-h-[44px] px-gutter-md rounded bg-surface-container-high border border-outline-variant font-body text-body-md"
                />
                {errors.email && (
                  <span className="font-body text-body-sm text-muted-burgundy">
                    {errors.email.message}
                  </span>
                )}
              </label>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-deep-library-green">
                  Learning Interests
                </span>
                <input
                  type="text"
                  {...register('interests')}
                  className="min-h-[44px] px-gutter-md rounded bg-surface-container-high border border-outline-variant font-body text-body-md"
                />
                {errors.interests && (
                  <span className="font-body text-body-sm text-muted-burgundy">
                    {errors.interests.message}
                  </span>
                )}
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-deep-library-green">
                  Educational Background
                </span>
                <input
                  type="text"
                  {...register('background')}
                  className="min-h-[44px] px-gutter-md rounded bg-surface-container-high border border-outline-variant font-body text-body-md"
                />
                {errors.background && (
                  <span className="font-body text-body-sm text-muted-burgundy">
                    {errors.background.message}
                  </span>
                )}
              </label>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-deep-library-green">
                  Weekly Study Goal (Hours)
                </span>
                <input
                  type="number"
                  min={1}
                  max={40}
                  {...register('weeklyGoalHours')}
                  className="min-h-[44px] px-gutter-md rounded bg-surface-container-high border border-outline-variant font-body text-body-md tabular-nums"
                />
                {errors.weeklyGoalHours && (
                  <span className="font-body text-body-sm text-muted-burgundy">
                    Please enter a weekly goal between 1 and 40 hours.
                  </span>
                )}
              </label>
            </div>

            <div
              id="settings"
              className="pt-gutter-md border-t border-outline-variant flex flex-col gap-gutter-sm"
            >
              <h3 className="font-headline text-headline-sm text-deep-library-green">
                Notification &amp; Accessibility Preferences
              </h3>
              <label className="inline-flex items-center gap-gutter-sm cursor-pointer">
                <input
                  type="checkbox"
                  {...register('reminderEmails')}
                  className="rounded border-outline-variant text-deep-library-green focus:ring-deep-library-green"
                />
                <span className="font-body text-body-md">
                  Email reminders 48 hours before quiz deadlines
                </span>
              </label>
              <label className="inline-flex items-center gap-gutter-sm cursor-pointer">
                <input
                  type="checkbox"
                  {...register('highContrastReading')}
                  className="rounded border-outline-variant text-deep-library-green focus:ring-deep-library-green"
                />
                <span className="font-body text-body-md">
                  Enable high-contrast warm parchment mode in Lesson Reading Room
                </span>
              </label>
            </div>

            <div className="pt-gutter-md flex justify-end">
              <button
                type="submit"
                className="px-gutter-xl py-gutter-sm min-h-[44px] rounded bg-antique-brass-gold text-on-antique-brass-gold font-label text-label-lg hover:opacity-90"
              >
                Save Changes
              </button>
            </div>
          </form>
        </section>
      </div>
    </StudentLayout>
  );
};
