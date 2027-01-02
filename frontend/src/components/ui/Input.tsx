import {
  forwardRef,
  useId,
  useState,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from 'react';
import { AlertCircle, ChevronDown, Eye, EyeOff } from 'lucide-react';
import { cn } from './cn';

export type InputSize = 'sm' | 'md' | 'lg';
export type InputVariant = 'default' | 'parchment';

interface BaseFieldProps {
  /** Visible label positioned above the field */
  label?: string;
  /** Appends a muted "(Optional)" tag next to the label */
  optional?: boolean;
  /** Helper caption displayed below the field when there is no error */
  helperText?: string;
  /** Validation error message; switches border & message to Muted Burgundy */
  error?: string;
  /** Positive validation message */
  success?: string;
  /** Surface variant matching Mindmint card & page backgrounds */
  variant?: InputVariant;
  /** Field sizing */
  inputSize?: InputSize;
  /** Extra classes applied to the outer field wrapper */
  containerClassName?: string;
}

export interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'>,
    BaseFieldProps {
  /** Icon rendered inside the left edge of the input */
  leftIcon?: ReactNode;
  /** Icon or custom adornment rendered inside the right edge */
  rightIcon?: ReactNode;
  /** When type="password", renders an accessible show/hide toggle button (default: true) */
  showPasswordToggle?: boolean;
}

const INPUT_SIZE_CLASSES: Record<InputSize, string> = {
  sm: 'h-9 text-xs px-3',
  md: 'h-11 text-sm px-3.5',
  lg: 'h-12 text-base px-4',
};

const INPUT_VARIANT_CLASSES: Record<InputVariant, string> = {
  default: 'bg-white text-ink-charcoal',
  parchment: 'bg-warm-parchment-light text-ink-charcoal',
};

function getBorderClasses(hasError: boolean, hasSuccess: boolean): string {
  if (hasError) {
    return 'border-muted-burgundy focus:border-muted-burgundy focus:ring-2 focus:ring-muted-burgundy/25';
  }
  if (hasSuccess) {
    return 'border-deep-library-green focus:border-deep-library-green focus:ring-2 focus:ring-deep-library-green/20';
  }
  return 'border-[#D8CCB0] hover:border-antique-brass-gold/70 focus:border-antique-brass-gold focus:ring-2 focus:ring-antique-brass-gold/25';
}

interface FieldChromeProps {
  id: string;
  label?: string;
  optional?: boolean;
  required?: boolean;
  helperText?: string;
  error?: string;
  success?: string;
  helperId: string;
  errorId: string;
  containerClassName?: string;
  children: ReactNode;
}

function FieldChrome({
  id,
  label,
  optional,
  required,
  helperText,
  error,
  success,
  helperId,
  errorId,
  containerClassName,
  children,
}: FieldChromeProps) {
  return (
    <div className={cn('flex flex-col gap-1.5', containerClassName)}>
      {label ? (
        <label
          htmlFor={id}
          className="flex items-center gap-1.5 text-sm font-medium text-deep-library-green"
        >
          <span>{label}</span>
          {required ? (
            <span className="text-muted-burgundy" aria-hidden="true">
              *
            </span>
          ) : null}
          {optional ? (
            <span className="text-xs font-normal text-ink-charcoal-subtle">(Optional)</span>
          ) : null}
        </label>
      ) : null}

      {children}

      {error ? (
        <p
          id={errorId}
          role="alert"
          className="flex items-center gap-1.5 text-xs font-medium text-muted-burgundy"
        >
          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      ) : success ? (
        <p id={helperId} className="text-xs font-medium text-deep-library-green">
          {success}
        </p>
      ) : helperText ? (
        <p id={helperId} className="text-xs text-ink-charcoal-subtle">
          {helperText}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Accessible form input styled for Mindmint's Warm Parchment & Surface Container forms,
 * with built-in validation styling, icons, and password visibility toggle.
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  {
    id: providedId,
    label,
    optional = false,
    helperText,
    error,
    success,
    variant = 'default',
    inputSize = 'md',
    leftIcon,
    rightIcon,
    showPasswordToggle = true,
    type = 'text',
    required,
    disabled,
    className,
    containerClassName,
    ...props
  },
  ref,
) {
  const generatedId = useId();
  const id = providedId ?? generatedId;
  const errorId = `${id}-error`;
  const helperId = `${id}-helper`;

  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const isPasswordType = type === 'password';
  const effectiveType = isPasswordType && showPasswordToggle && isPasswordVisible ? 'text' : type;
  const hasRightElement = Boolean(rightIcon || (isPasswordType && showPasswordToggle));

  const describedBy = error
    ? errorId
    : helperText || success
      ? helperId
      : undefined;

  return (
    <FieldChrome
      id={id}
      label={label}
      optional={optional}
      required={required}
      helperText={helperText}
      error={error}
      success={success}
      helperId={helperId}
      errorId={errorId}
      containerClassName={containerClassName}
    >
      <div className="relative flex items-center">
        {leftIcon ? (
          <span
            className="pointer-events-none absolute left-3.5 inline-flex items-center text-ink-charcoal-subtle"
            aria-hidden="true"
          >
            {leftIcon}
          </span>
        ) : null}

        <input
          ref={ref}
          id={id}
          type={effectiveType}
          required={required}
          disabled={disabled}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={describedBy}
          className={cn(
            'w-full rounded-lg border font-sans transition-colors duration-150',
            'placeholder:text-ink-charcoal-subtle/75 focus:outline-none',
            'disabled:cursor-not-allowed disabled:bg-warm-parchment/60 disabled:text-ink-charcoal-subtle',
            INPUT_VARIANT_CLASSES[variant],
            INPUT_SIZE_CLASSES[inputSize],
            getBorderClasses(Boolean(error), Boolean(success)),
            Boolean(leftIcon) && 'pl-10',
            hasRightElement && 'pr-10',
            className,
          )}
          {...props}
        />

        {isPasswordType && showPasswordToggle ? (
          <button
            type="button"
            onClick={() => setIsPasswordVisible((prev) => !prev)}
            disabled={disabled}
            aria-label={isPasswordVisible ? 'Hide password' : 'Show password'}
            className="absolute right-2.5 inline-flex h-7 w-7 items-center justify-center rounded-md text-ink-charcoal-subtle transition-colors hover:bg-warm-parchment hover:text-deep-library-green focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-antique-brass-gold"
          >
            {isPasswordVisible ? (
              <EyeOff className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Eye className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        ) : rightIcon ? (
          <span
            className="pointer-events-none absolute right-3.5 inline-flex items-center text-ink-charcoal-subtle"
            aria-hidden="true"
          >
            {rightIcon}
          </span>
        ) : null}
      </div>
    </FieldChrome>
  );
});

export interface TextareaProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement>,
    BaseFieldProps {}

/**
 * Multi-line margin notes & lesson body textarea styled with Mindmint form tokens.
 */
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  {
    id: providedId,
    label,
    optional = false,
    helperText,
    error,
    success,
    variant = 'default',
    required,
    disabled,
    rows = 4,
    className,
    containerClassName,
    ...props
  },
  ref,
) {
  const generatedId = useId();
  const id = providedId ?? generatedId;
  const errorId = `${id}-error`;
  const helperId = `${id}-helper`;

  const describedBy = error
    ? errorId
    : helperText || success
      ? helperId
      : undefined;

  return (
    <FieldChrome
      id={id}
      label={label}
      optional={optional}
      required={required}
      helperText={helperText}
      error={error}
      success={success}
      helperId={helperId}
      errorId={errorId}
      containerClassName={containerClassName}
    >
      <textarea
        ref={ref}
        id={id}
        rows={rows}
        required={required}
        disabled={disabled}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={describedBy}
        className={cn(
          'w-full rounded-lg border px-3.5 py-2.5 font-sans text-sm leading-relaxed transition-colors duration-150',
          'placeholder:text-ink-charcoal-subtle/75 focus:outline-none',
          'disabled:cursor-not-allowed disabled:bg-warm-parchment/60 disabled:text-ink-charcoal-subtle',
          INPUT_VARIANT_CLASSES[variant],
          getBorderClasses(Boolean(error), Boolean(success)),
          className,
        )}
        {...props}
      />
    </FieldChrome>
  );
});

export interface SelectProps
  extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size'>,
    BaseFieldProps {}

/**
 * Accessible select dropdown matching Mindmint catalogue filter & form controls.
 */
export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  {
    id: providedId,
    label,
    optional = false,
    helperText,
    error,
    success,
    variant = 'default',
    inputSize = 'md',
    required,
    disabled,
    className,
    containerClassName,
    children,
    ...props
  },
  ref,
) {
  const generatedId = useId();
  const id = providedId ?? generatedId;
  const errorId = `${id}-error`;
  const helperId = `${id}-helper`;

  const describedBy = error
    ? errorId
    : helperText || success
      ? helperId
      : undefined;

  return (
    <FieldChrome
      id={id}
      label={label}
      optional={optional}
      required={required}
      helperText={helperText}
      error={error}
      success={success}
      helperId={helperId}
      errorId={errorId}
      containerClassName={containerClassName}
    >
      <div className="relative flex items-center">
        <select
          ref={ref}
          id={id}
          required={required}
          disabled={disabled}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={describedBy}
          className={cn(
            'w-full appearance-none rounded-lg border pr-10 font-sans transition-colors duration-150',
            'focus:outline-none disabled:cursor-not-allowed disabled:bg-warm-parchment/60 disabled:text-ink-charcoal-subtle',
            INPUT_VARIANT_CLASSES[variant],
            INPUT_SIZE_CLASSES[inputSize],
            getBorderClasses(Boolean(error), Boolean(success)),
            className,
          )}
          {...props}
        >
          {children}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-3 h-4 w-4 text-ink-charcoal-subtle"
          aria-hidden="true"
        />
      </div>
    </FieldChrome>
  );
});

