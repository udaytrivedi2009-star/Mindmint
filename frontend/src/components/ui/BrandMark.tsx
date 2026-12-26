import React from 'react';
import { Link } from 'react-router-dom';

interface BrandMarkProps {
  subtitle?: string;
  to?: string;
  compact?: boolean;
}

export const BrandMark: React.FC<BrandMarkProps> = ({
  subtitle = 'Learn · Practice · Grow',
  to = '/',
  compact = false,
}) => {
  const content = (
    <div className="flex items-center gap-gutter-sm">
      <img
        src="/assets/stitch-8e060cc22b.jpg"
        alt="Mindmint emblem"
        className={`${compact ? 'w-8 h-8' : 'w-10 h-10'} rounded object-cover border border-antique-brass-gold shrink-0`}
      />
      <div className="flex flex-col">
        <span className="font-headline text-headline-sm text-warm-parchment tracking-wide leading-none">
          MINDMINT
        </span>
        {subtitle && (
          <span
            className={`font-body text-label-sm text-warm-parchment/80 mt-0.5 ${
              subtitle === 'Admin Authority' ? 'uppercase tracking-wider font-label' : 'italic'
            }`}
          >
            {subtitle}
          </span>
        )}
      </div>
    </div>
  );

  if (!to) return content;

  return (
    <Link
      to={to}
      className="inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-antique-brass-gold rounded"
    >
      {content}
    </Link>
  );
};
