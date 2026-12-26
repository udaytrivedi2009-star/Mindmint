import React from 'react';
import { BookOpen } from 'lucide-react';

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  description,
  actionLabel,
  onAction,
}) => (
  <div className="bg-surface-container border border-outline-variant rounded-lg p-gutter-xl text-center flex flex-col items-center gap-gutter-md">
    <BookOpen className="w-11 h-11 text-muted" aria-hidden="true" />
    <h2 className="font-headline text-headline-md text-deep-library-green">{title}</h2>
    <p className="font-body text-body-md text-muted max-w-md">{description}</p>
    {actionLabel && onAction && (
      <button
        type="button"
        onClick={onAction}
        className="px-gutter-lg py-gutter-sm min-h-[44px] rounded bg-antique-brass-gold text-on-antique-brass-gold font-label text-label-lg hover:opacity-90 transition-opacity"
      >
        {actionLabel}
      </button>
    )}
  </div>
);
