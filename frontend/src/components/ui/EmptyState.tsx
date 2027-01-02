import type { ReactNode } from 'react';
import { BookOpen } from 'lucide-react';
import { Button } from './Button';
import { Card } from './Card';
import { cn } from './cn';

export interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

/**
 * Calm Mindmint empty state recovery card for catalogue, shelf, and admin tables.
 */
export function EmptyState({
  icon,
  title,
  description,
  actionLabel,
  onAction,
  className,
}: EmptyStateProps) {
  return (
    <Card
      variant="surface"
      padding="lg"
      className={cn('text-center flex flex-col items-center justify-center gap-3', className)}
    >
      <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-antique-brass-gold/40 bg-warm-parchment text-deep-library-green">
        {icon ?? <BookOpen className="h-5 w-5" aria-hidden="true" />}
      </div>
      <div className="max-w-md space-y-1">
        <h3 className="font-serif text-xl font-semibold text-deep-library-green">{title}</h3>
        <p className="text-sm leading-relaxed text-ink-charcoal-muted">{description}</p>
      </div>
      {actionLabel && onAction ? (
        <Button variant="primary" size="sm" onClick={onAction} className="mt-1">
          {actionLabel}
        </Button>
      ) : null}
    </Card>
  );
}

