import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from './cn';

export type CardVariant =
  | 'surface'
  | 'parchment'
  | 'espresso'
  | 'green'
  | 'certificate'
  | 'burgundy';

export type CardPadding = 'none' | 'sm' | 'md' | 'lg';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  /** Surface palette matching Mindmint's library containers */
  variant?: CardVariant;
  /** Internal spacing preset */
  padding?: CardPadding;
  /** Adds subtle hover elevation and brass highlight for clickable cards */
  interactive?: boolean;
  /** Adds a classic double-line inset border (ideal for certificates & borrower cards) */
  insetFrame?: boolean;
}

const CARD_VARIANT_CLASSES: Record<CardVariant, string> = {
  surface:
    'bg-surface-container text-ink-charcoal border border-parchment-border shadow-library-card',
  parchment:
    'bg-warm-parchment text-ink-charcoal border border-parchment-border shadow-library-card',
  espresso:
    'bg-espresso-brown text-surface-container border border-antique-brass-gold/30 shadow-library-dark',
  green:
    'bg-deep-library-green text-surface-container border border-antique-brass-gold/25 shadow-library-dark',
  certificate:
    'bg-surface-container text-ink-charcoal border-2 border-antique-brass-gold shadow-library-elevated',
  burgundy:
    'bg-[#FBF3F4] text-ink-charcoal border border-muted-burgundy/40 shadow-library-card',
};

const CARD_PADDING_CLASSES: Record<CardPadding, string> = {
  none: 'p-0',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
};

/**
 * Mindmint editorial card container supporting parchment surfaces, dark espresso bookshelves,
 * deep-library-green study panels, and double-framed certificate cards.
 */
export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(
  {
    variant = 'surface',
    padding = 'md',
    interactive = false,
    insetFrame = false,
    className,
    children,
    ...props
  },
  ref,
) {
  return (
    <div
      ref={ref}
      className={cn(
        'relative rounded-folio transition-all duration-200',
        CARD_VARIANT_CLASSES[variant],
        CARD_PADDING_CLASSES[padding],
        interactive &&
          'cursor-pointer hover:-translate-y-0.5 hover:shadow-library-elevated hover:border-antique-brass-gold',
        className,
      )}
      {...props}
    >
      {insetFrame ? (
        <div className="rounded-library border border-antique-brass-gold/45 p-5 sm:p-6">
          {children}
        </div>
      ) : (
        children
      )}
    </div>
  );
});

export interface CardHeaderProps extends HTMLAttributes<HTMLDivElement> {
  /** Renders a warm bottom divider beneath the header */
  divided?: boolean;
}

export const CardHeader = forwardRef<HTMLDivElement, CardHeaderProps>(function CardHeader(
  { divided = false, className, ...props },
  ref,
) {
  return (
    <div
      ref={ref}
      className={cn(
        'flex flex-col gap-1.5',
        divided && 'pb-4 mb-4 border-b border-parchment-border/80',
        className,
      )}
      {...props}
    />
  );
});

export interface CardTitleProps extends HTMLAttributes<HTMLHeadingElement> {
  as?: 'h1' | 'h2' | 'h3' | 'h4';
}

export const CardTitle = forwardRef<HTMLHeadingElement, CardTitleProps>(function CardTitle(
  { as: Tag = 'h3', className, ...props },
  ref,
) {
  return (
    <Tag
      ref={ref}
      className={cn('font-serif text-xl font-semibold tracking-tight text-current', className)}
      {...props}
    />
  );
});

export const CardDescription = forwardRef<HTMLParagraphElement, HTMLAttributes<HTMLParagraphElement>>(
  function CardDescription({ className, ...props }, ref) {
    return (
      <p
        ref={ref}
        className={cn('text-sm leading-relaxed opacity-80', className)}
        {...props}
      />
    );
  },
);

export const CardContent = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  function CardContent({ className, ...props }, ref) {
    return <div ref={ref} className={cn('space-y-3', className)} {...props} />;
  },
);

export interface CardFooterProps extends HTMLAttributes<HTMLDivElement> {
  /** Renders a subtle top divider above footer actions */
  divided?: boolean;
}

export const CardFooter = forwardRef<HTMLDivElement, CardFooterProps>(function CardFooter(
  { divided = false, className, ...props },
  ref,
) {
  return (
    <div
      ref={ref}
      className={cn(
        'flex flex-wrap items-center justify-between gap-3',
        divided && 'pt-4 mt-4 border-t border-parchment-border/80',
        className,
      )}
      {...props}
    />
  );
});

