import type { ReactNode } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BrandLogo } from '../../../components/layout/BrandLogo';
import { cn } from '../../../components/ui/cn';

export interface AuthLayoutProps {
  children: ReactNode;
  /** Top-right contextual link label */
  topLinkLabel: string;
  /** Top-right contextual link route */
  topLinkTo: string;
  /** Direction of arrow icon in top-right link */
  topLinkDirection?: 'back' | 'forward';
  /** Subtle colophon text at the bottom of the dark library canvas */
  footerNote?: string;
  /** Card max-width preset */
  maxWidth?: 'sm' | 'md';
}

/**
 * Full-bleed Deep Library Green checkered auth canvas framing the Warm Parchment
 * Sign In and Create Account cards.
 */
export function AuthLayout({
  children,
  topLinkLabel,
  topLinkTo,
  topLinkDirection = 'back',
  footerNote = 'Mindmint Digital Library · Academic Integrity & Scholar Privacy',
  maxWidth = 'sm',
}: AuthLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-library-pattern text-surface-container">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      {/* Top Auth Header */}
      <header className="w-full px-4 py-5 sm:px-8">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
          <BrandLogo subtitle="Learn · Practice · Grow" />

          <Link
            to={topLinkTo}
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium text-warm-parchment/90 transition-colors hover:bg-white/[0.06] hover:text-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-antique-brass-gold"
          >
            {topLinkDirection === 'back' ? (
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            ) : null}
            <span>{topLinkLabel}</span>
            {topLinkDirection === 'forward' ? (
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            ) : null}
          </Link>
        </div>
      </header>

      {/* Centered Parchment Card */}
      <main
        id="main-content"
        tabIndex={-1}
        className="flex-1 flex items-center justify-center px-4 py-6 sm:px-6 focus:outline-none"
      >
        <div
          className={cn(
            'w-full rounded-folio border border-antique-brass-gold/40 bg-surface-container p-6 text-ink-charcoal shadow-library-dark sm:p-8',
            maxWidth === 'sm' ? 'max-w-[460px]' : 'max-w-[540px]',
          )}
        >
          {children}
        </div>
      </main>

      {/* Subtle Colophon Footer */}
      <footer className="px-4 py-5 text-center text-xs text-warm-parchment/65">
        {footerNote}
      </footer>
    </div>
  );
}

