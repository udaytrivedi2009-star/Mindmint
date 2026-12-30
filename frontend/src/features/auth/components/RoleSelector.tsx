import { BookOpenCheck, GraduationCap } from 'lucide-react';
import { cn } from '../../../components/ui/cn';
import type { UserRole } from '../../../types/auth';

export interface RoleSelectorProps {
  value: UserRole;
  onChange: (role: UserRole) => void;
  label?: string;
  error?: string;
  disabled?: boolean;
}

const ROLE_OPTIONS: Array<{
  value: UserRole;
  title: string;
  subtitle: string;
  icon: typeof GraduationCap;
}> = [
  {
    value: 'student',
    title: 'Student',
    subtitle: 'Curate shelf & earn certificates',
    icon: GraduationCap,
  },
  {
    value: 'instructor',
    title: 'Instructor',
    subtitle: 'Author courses & manage exams',
    icon: BookOpenCheck,
  },
];

/**
 * Accessible two-option role selector for choosing Student or Instructor portal access.
 */
export function RoleSelector({
  value,
  onChange,
  label = 'Select Portal Role',
  error,
  disabled = false,
}: RoleSelectorProps) {
  return (
    <div className="space-y-1.5">
      <span className="block text-sm font-medium text-deep-library-green">{label}</span>

      <div role="radiogroup" aria-label={label} className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {ROLE_OPTIONS.map((option) => {
          const Icon = option.icon;
          const isSelected = value === option.value;

          return (
            <button
              key={option.value}
              type="button"
              role="radio"
              aria-checked={isSelected}
              disabled={disabled}
              onClick={() => onChange(option.value)}
              className={cn(
                'group flex items-start gap-3 rounded-lg border p-3 text-left transition-all duration-150',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-antique-brass-gold focus-visible:ring-offset-2 focus-visible:ring-offset-surface-container',
                'disabled:opacity-60 disabled:pointer-events-none',
                isSelected
                  ? 'border-antique-brass-gold bg-espresso-brown text-surface-container shadow-sm'
                  : 'border-[#D8CCB0] bg-white/90 text-ink-charcoal hover:border-antique-brass-gold/80 hover:bg-warm-parchment-light',
              )}
            >
              <span
                className={cn(
                  'mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md border transition-colors',
                  isSelected
                    ? 'border-antique-brass-gold/60 bg-antique-brass-gold text-ink-charcoal'
                    : 'border-parchment-border bg-warm-parchment text-deep-library-green',
                )}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>

              <span className="min-w-0">
                <span
                  className={cn(
                    'block text-sm font-semibold leading-tight',
                    isSelected ? 'text-surface-container' : 'text-deep-library-green',
                  )}
                >
                  {option.title}
                </span>
                <span
                  className={cn(
                    'mt-0.5 block text-[11px] leading-snug',
                    isSelected ? 'text-warm-parchment/80' : 'text-ink-charcoal-subtle',
                  )}
                >
                  {option.subtitle}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {error ? (
        <p role="alert" className="text-xs font-medium text-muted-burgundy">
          {error}
        </p>
      ) : null}
    </div>
  );
}

