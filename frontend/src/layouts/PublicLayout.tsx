import React, { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { BrandMark } from '../components/ui/BrandMark';

interface PublicLayoutProps {
  children: React.ReactNode;
}

export const PublicLayout: React.FC<PublicLayoutProps> = ({ children }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileMenuOpen]);

  return (
    <div className="bg-warm-parchment text-ink-charcoal font-body min-h-screen flex flex-col">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <header className="bg-deep-library-green library-pattern text-on-deep-library-green border-b border-antique-brass-gold/40 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-gutter-lg h-[72px] flex items-center justify-between gap-gutter-md">
          <BrandMark to="/" />

          <nav aria-label="Public navigation" className="hidden md:flex items-center gap-gutter-lg">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `font-label text-label-lg py-1 transition-colors duration-state-change ${
                  isActive
                    ? 'text-warm-parchment border-b-2 border-antique-brass-gold'
                    : 'text-warm-parchment hover:text-antique-brass-gold'
                }`
              }
            >
              Home
            </NavLink>
            <Link
              to="/student/catalogue"
              className="font-label text-label-lg text-warm-parchment hover:text-antique-brass-gold transition-colors duration-state-change"
            >
              Explore Courses
            </Link>
            <Link
              to="/#about"
              className="font-label text-label-lg text-warm-parchment hover:text-antique-brass-gold transition-colors duration-state-change"
            >
              About
            </Link>
            <Link
              to="/sign-in"
              className="font-label text-label-lg text-warm-parchment hover:text-antique-brass-gold transition-colors duration-state-change"
            >
              Sign In
            </Link>
            <Link
              to="/create-account"
              className="inline-flex items-center px-gutter-md py-gutter-sm min-h-[40px] rounded bg-antique-brass-gold text-on-antique-brass-gold font-label text-label-lg border border-espresso-brown/30 hover:opacity-90 transition-opacity duration-state-change"
            >
              Start Learning
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-antique-brass-gold/50 text-warm-parchment"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden bg-surface-dark border-t border-antique-brass-gold/30 px-gutter-lg py-gutter-md flex flex-col gap-gutter-sm animate-surface-enter"
          >
            <NavLink
              to="/"
              end
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `font-label text-label-lg py-gutter-xs ${
                  isActive ? 'text-antique-brass-gold' : 'text-warm-parchment'
                }`
              }
            >
              Home
            </NavLink>
            <Link
              to="/student/catalogue"
              onClick={() => setMobileMenuOpen(false)}
              className="font-label text-label-lg text-warm-parchment py-gutter-xs"
            >
              Explore Courses
            </Link>
            <Link
              to="/#about"
              onClick={() => setMobileMenuOpen(false)}
              className="font-label text-label-lg text-warm-parchment py-gutter-xs"
            >
              About
            </Link>
            <Link
              to="/sign-in"
              onClick={() => setMobileMenuOpen(false)}
              className="font-label text-label-lg text-warm-parchment py-gutter-xs"
            >
              Sign In
            </Link>
            <Link
              to="/create-account"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center justify-center px-gutter-md py-gutter-sm min-h-[44px] rounded bg-antique-brass-gold text-on-antique-brass-gold font-label text-label-lg"
            >
              Start Learning
            </Link>
          </nav>
        )}
      </header>

      <main id="main-content" className="flex-1">{children}</main>

      <footer className="bg-deep-library-green library-pattern text-on-deep-library-green border-t border-antique-brass-gold/40 py-gutter-xl">
        <div className="max-w-7xl mx-auto px-gutter-lg grid grid-cols-1 md:grid-cols-4 gap-gutter-lg">
          <div className="md:col-span-2 flex flex-col gap-gutter-sm">
            <BrandMark to="/" subtitle="" compact />
            <p className="font-body text-body-sm text-warm-parchment/80 max-w-sm">
              Learn · Practice · Grow. An academic digital library and learning management platform
              built for focused scholars.
            </p>
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <h4 className="font-label text-label-md text-warm-parchment uppercase tracking-wider mb-gutter-xs">
              Library
            </h4>
            <Link
              to="/student/catalogue"
              className="font-body text-body-sm text-warm-parchment/85 hover:text-antique-brass-gold"
            >
              Explore Catalogue
            </Link>
            <Link
              to="/student/dashboard"
              className="font-body text-body-sm text-warm-parchment/85 hover:text-antique-brass-gold"
            >
              Student Portal
            </Link>
            <Link
              to="/admin/dashboard"
              className="font-body text-body-sm text-warm-parchment/85 hover:text-antique-brass-gold"
            >
              Administrator Portal
            </Link>
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <h4 className="font-label text-label-md text-warm-parchment uppercase tracking-wider mb-gutter-xs">
              Account
            </h4>
            <Link
              to="/sign-in"
              className="font-body text-body-sm text-warm-parchment/85 hover:text-antique-brass-gold"
            >
              Sign In
            </Link>
            <Link
              to="/create-account"
              className="font-body text-body-sm text-warm-parchment/85 hover:text-antique-brass-gold"
            >
              Create Account
            </Link>
            <Link
              to="/student/certificates"
              className="font-body text-body-sm text-warm-parchment/85 hover:text-antique-brass-gold"
            >
              Verify Certificate
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
};
