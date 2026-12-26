import React from 'react';

type BadgeVariant = 'success' | 'warning' | 'error' | 'neutral' | 'gold' | 'stamp';

interface StatusBadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  success: 'bg-deep-library-green text-on-deep-library-green border border-deep-library-green',
  warning: 'bg-antique-brass-gold/25 text-espresso-brown border border-antique-brass-gold',
  error: 'bg-muted-burgundy text-on-muted-burgundy border border-muted-burgundy',
  neutral: 'bg-surface-container-low text-ink-charcoal border border-outline-variant',
  gold: 'bg-antique-brass-gold text-on-antique-brass-gold border border-espresso-brown/30',
  stamp: 'bg-transparent text-muted-burgundy border border-muted-burgundy font-mono text-mono-sm -rotate-2',
};

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  children,
  variant = 'neutral',
  className = '',
}) => (
  <span
    role="status"
    className={`inline-flex items-center px-2 py-0.5 rounded-sm font-label text-label-sm ${VARIANT_CLASSES[variant]} ${className}`}
  >
    {children}
  </span>
);
