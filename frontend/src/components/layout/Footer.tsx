import { Link } from 'react-router-dom';
import { cn } from '../ui/cn';
import { BrandLogo } from './BrandLogo';
import { DEFAULT_FOOTER_SECTIONS, type FooterSection } from './navigation';

const CURRENT_YEAR = new Date().getFullYear();

export interface FooterProps {
  /** Link columns rendered beside the brand summary */
  sections?: FooterSection[];
  /** Descriptive copy beneath the Mindmint logo */
  description?: string;
  className?: string;
}

/**
 * Mindmint library footer in Deep Library Green with 3-column academic navigation
 * and colophon bar. Automatically hidden during certificate printing via `.no-print`.
 */
export function Footer({
  sections = DEFAULT_FOOTER_SECTIONS,
  description = 'Learn · Practice · Grow. An academic digital library and learning management platform built for focused scholars.',
  className,
}: FooterProps) {
  return (
    <footer
      className={cn(
        'bg-library-pattern border-t border-antique-brass-gold/30 text-warm-parchment no-print',
        className,
      )}
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="md:col-span-6 space-y-4">
            <BrandLogo showSubtitle={false} />
            <p className="max-w-md text-sm leading-relaxed text-warm-parchment/80">
              {description}
            </p>
          </div>

          {/* Navigation Columns */}
          {sections.map((section) => (
            <div key={section.title} className="md:col-span-3 space-y-3">
              <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-antique-brass-gold-light">
                {section.title}
              </h2>
              <ul className="space-y-2.5 text-sm">
                {section.links.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="inline-block rounded text-warm-parchment/85 transition-colors hover:text-surface-container hover:underline hover:decoration-antique-brass-gold/70 hover:underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-antique-brass-gold"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Colophon Bar */}
        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-antique-brass-gold/20 pt-6 text-xs text-warm-parchment/70 sm:flex-row sm:items-center">
          <p>
            &copy; {CURRENT_YEAR} Mindmint Digital Academic Library · Academic Integrity &amp;
            Scholar Privacy
          </p>
          <span className="font-mono tracking-wider text-antique-brass-gold-light/90">
            EST. 2026
          </span>
        </div>
      </div>
    </footer>
  );
}
