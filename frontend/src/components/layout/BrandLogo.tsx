import { BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '../ui/cn';

export interface BrandLogoProps {
  /** Target route when clicking the brand mark */
  to?: string;
  /** Optional subtitle below the MINDMINT wordmark */
  subtitle?: string;
  /** Whether to show the subtitle */
  showSubtitle?: boolean;
  className?: string;
}

/**
 * Shared Mindmint library crest and serif wordmark used across Navbar and Footer.
 */
export function BrandLogo({
  to = '/',
  subtitle = 'Learn · Practice · Grow',
  showSubtitle = true,
  className,
}: BrandLogoProps) {
  return (
    <Link
      to={to}
      aria-label="Mindmint Digital Academic Library Home"
      className={cn(
        'group inline-flex items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-antique-brass-gold focus-visible:ring-offset-2 focus-visible:ring-offset-deep-library-green',
        className,
      )}
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-antique-brass-gold/55 bg-surface-container text-deep-library-green shadow-sm transition-transform duration-150 group-hover:scale-[1.03]">
        <BookOpen className="h-5 w-5" aria-hidden="true" />
      </span>
      <span className="flex flex-col">
        <span className="font-serif text-lg font-bold tracking-wider text-surface-container leading-none">
          MINDMINT
        </span>
        {showSubtitle && subtitle ? (
          <span className="mt-1 text-[11px] italic tracking-wider text-warm-parchment/80 leading-none">
            {subtitle}
          </span>
        ) : null}
      </span>
    </Link>
  );
}

