import type { HTMLAttributes } from 'react';
import { cn } from './cn';

export type BadgeVariant =
  | 'default'
  | 'brass'
  | 'green'
  | 'espresso'
  | 'burgundy'
  | 'outline';

export type BadgeSize = 'sm' | 'md';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: BadgeSize;
  /** Uses Source Code Pro monospace + tabular numerals (ideal for IDs, due dates, and timers) */
  mono?: boolean;
}

const BADGE_VARIANT_CLASSES: Record<BadgeVariant, string> = {
  default: 'bg-warm-parchment text-ink-charcoal-muted border border-parchment-border',
  brass: 'bg-antique-brass-gold/20 text-espresso-brown border border-antique-brass-gold/50',
  green: 'bg-deep-library-green text-surface-container border border-deep-library-green',
  espresso: 'bg-espresso-brown text-surface-container border border-antique-brass-gold/30',
  burgundy: 'bg-muted-burgundy text-surface-container border border-muted-burgundy',
  outline: 'bg-transparent text-deep-library-green border border-parchment-border',
};

const BADGE_SIZE_CLASSES: Record<BadgeSize, string> = {
  sm: 'px-2 py-0.5 text-[11px]',
  md: 'px-2.5 py-1 text-xs',
};

/**
 * Compact status pill & stamp for course levels, due-date slips, verification badges, and timers.
 */
export function Badge({
  variant = 'default',
  size = 'sm',
  mono = false,
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-md font-medium leading-none whitespace-nowrap',
        mono ? 'font-mono tabular-nums tracking-wide' : 'font-sans',
        BADGE_VARIANT_CLASSES[variant],
        BADGE_SIZE_CLASSES[size],
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}

