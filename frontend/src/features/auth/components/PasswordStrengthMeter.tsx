import { cn } from '../../../components/ui/cn';
import { getPasswordStrength } from '../schemas/authSchemas';

export interface PasswordStrengthMeterProps {
  password: string;
}

const SEGMENT_ACTIVE_COLORS: Record<1 | 2 | 3 | 4, string> = {
  1: 'bg-muted-burgundy',
  2: 'bg-antique-brass-gold',
  3: 'bg-deep-library-green-light',
  4: 'bg-deep-library-green',
};

const LABEL_COLORS: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: 'text-ink-charcoal-subtle',
  1: 'text-muted-burgundy',
  2: 'text-espresso-brown',
  3: 'text-deep-library-green',
  4: 'text-deep-library-green font-semibold',
};

/**
 * 4-segment password strength meter styled in Mindmint library colors.
 */
export function PasswordStrengthMeter({ password }: PasswordStrengthMeterProps) {
  const { score, label } = getPasswordStrength(password);

  return (
    <div className="space-y-1.5" aria-live="polite">
      <div className="flex items-center justify-between text-xs">
        <span className="font-medium text-ink-charcoal-muted">Password Strength</span>
        <span className={cn('font-medium', LABEL_COLORS[score])}>
          {score === 0 ? 'Enter password' : label}
        </span>
      </div>

      <div className="grid grid-cols-4 gap-1.5" aria-hidden="true">
        {[1, 2, 3, 4].map((segment) => {
          const isFilled = score >= segment;
          const activeClass = score > 0 ? SEGMENT_ACTIVE_COLORS[score as 1 | 2 | 3 | 4] : '';

          return (
            <span
              key={segment}
              className={cn(
                'h-1.5 rounded-full transition-colors duration-200',
                isFilled ? activeClass : 'bg-parchment-border',
              )}
            />
          );
        })}
      </div>
    </div>
  );
}

