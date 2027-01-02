import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { Loader2 } from 'lucide-react';
import { cn } from './cn';

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'espresso'
  | 'outline'
  | 'ghost'
  | 'danger'
  | 'danger-outline';

export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual style mapped to Mindmint's academic library palette */
  variant?: ButtonVariant;
  /** Control vertical height, padding, and typography size */
  size?: ButtonSize;
  /** Displays a loading spinner and disables interaction */
  isLoading?: boolean;
  /** Optional text shown next to the spinner while loading */
  loadingText?: string;
  /** Icon rendered before the button label */
  leftIcon?: ReactNode;
  /** Icon rendered after the button label */
  rightIcon?: ReactNode;
  /** Expands button to fill its container width */
  fullWidth?: boolean;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-antique-brass-gold text-ink-charcoal border border-antique-brass-gold hover:bg-antique-brass-gold-hover hover:border-antique-brass-gold-hover shadow-sm active:translate-y-px',
  secondary:
    'bg-deep-library-green text-surface-container border border-deep-library-green hover:bg-deep-library-green-dark hover:border-deep-library-green-dark shadow-sm active:translate-y-px',
  espresso:
    'bg-espresso-brown text-surface-container border border-antique-brass-gold/35 hover:bg-espresso-brown-light hover:border-antique-brass-gold/60 shadow-sm active:translate-y-px',
  outline:
    'bg-surface-container-warm text-deep-library-green border border-parchment-border hover:bg-warm-parchment hover:border-antique-brass-gold active:translate-y-px',
  ghost:
    'bg-transparent text-deep-library-green border border-transparent hover:bg-warm-parchment-dark/60',
  danger:
    'bg-muted-burgundy text-surface-container border border-muted-burgundy hover:bg-muted-burgundy-dark hover:border-muted-burgundy-dark shadow-sm active:translate-y-px',
  'danger-outline':
    'bg-transparent text-muted-burgundy border border-muted-burgundy/45 hover:bg-muted-burgundy/10 hover:border-muted-burgundy',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'h-8 px-3 text-xs gap-1.5 rounded-md',
  md: 'h-10 px-4 text-sm gap-2 rounded-lg',
  lg: 'h-12 px-6 text-base gap-2.5 rounded-library',
};

/**
 * Reusable Mindmint button primitive supporting academic CTAs, dark reading hall actions,
 * subtle parchment outlines, loading feedback, and keyboard focus rings.
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = 'primary',
    size = 'md',
    isLoading = false,
    loadingText,
    leftIcon,
    rightIcon,
    fullWidth = false,
    disabled,
    type = 'button',
    className,
    children,
    ...props
  },
  ref,
) {
  const isDisabled = Boolean(disabled || isLoading);

  return (
    <button
      ref={ref}
      type={type}
      disabled={isDisabled}
      aria-busy={isLoading || undefined}
      className={cn(
        'inline-flex items-center justify-center font-sans font-semibold tracking-tight select-none',
        'transition-colors duration-150 ease-out',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-antique-brass-gold focus-visible:ring-offset-2 focus-visible:ring-offset-warm-parchment',
        'disabled:opacity-55 disabled:pointer-events-none disabled:shadow-none',
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        fullWidth && 'w-full',
        className,
      )}
      {...props}
    >
      {isLoading ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin shrink-0" aria-hidden="true" />
          <span>{loadingText ?? children}</span>
        </>
      ) : (
        <>
          {leftIcon ? <span className="inline-flex shrink-0">{leftIcon}</span> : null}
          <span>{children}</span>
          {rightIcon ? <span className="inline-flex shrink-0">{rightIcon}</span> : null}
        </>
      )}
    </button>
  );
});

