import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowRight, LogOut, Menu, X } from 'lucide-react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../hooks/redux';
import { getDefaultPortalForRole, ROUTES } from '../../routes/paths';
import { logout } from '../../store/authSlice';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { cn } from '../ui/cn';
import { BrandLogo } from './BrandLogo';
import { DEFAULT_PUBLIC_NAV_ITEMS, type NavItem } from './navigation';

export interface NavbarProps {
  /** Navigation links rendered in the desktop bar and mobile drawer */
  navItems?: NavItem[];
  /** Subtitle displayed beneath the MINDMINT wordmark */
  brandSubtitle?: string;
  /** Primary action button label on the right */
  ctaLabel?: string;
  /** Route navigated to when clicking the primary action button */
  ctaTo?: string;
  /** Optional custom click handler overriding default ctaTo navigation */
  onCtaClick?: () => void;
  /** Optional custom right-side slot replacing the default CTA button */
  rightSlot?: ReactNode;
  className?: string;
}

/**
 * Sticky 72px Mindmint public navigation bar in Deep Library Green with
 * Antique Brass Gold active indicators, auth-aware portal shortcuts, and an
 * Escape-dismissible mobile menu.
 */
export function Navbar({
  navItems,
  brandSubtitle = 'Learn · Practice · Grow',
  ctaLabel = 'Start Learning',
  ctaTo = '/courses',
  onCtaClick,
  rightSlot,
  className,
}: NavbarProps) {
  const [openedPath, setOpenedPath] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);

  // Derive open state from current pathname so route changes close the drawer without an effect
  const mobileOpen = openedPath === location.pathname;

  const effectiveNavItems: NavItem[] =
    navItems ??
    (user
      ? [
          { label: 'Home', to: ROUTES.home, end: true },
          { label: 'Explore Courses', to: ROUTES.courses },
          { label: 'UI Kit', to: ROUTES.uiKit },
          {
            label: user.role === 'instructor' ? 'Admin Portal' : 'Student Portal',
            to: getDefaultPortalForRole(user.role),
          },
          { label: 'Profile', to: ROUTES.profile },
        ]
      : DEFAULT_PUBLIC_NAV_ITEMS);

  // Dismiss mobile menu on Escape key or outside click
  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenedPath(null);
      }
    };

    const handlePointerDown = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpenedPath(null);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
    };
  }, [mobileOpen]);

  const handleToggleMobile = () => {
    setOpenedPath((prev) => (prev === location.pathname ? null : location.pathname));
  };

  const handleCta = () => {
    setOpenedPath(null);
    if (onCtaClick) {
      onCtaClick();
      return;
    }
    navigate(ctaTo);
  };

  const handleSignOut = () => {
    setOpenedPath(null);
    dispatch(logout());
    navigate(ROUTES.login);
  };

  const renderRightControl = (fullWidth = false) => {
    if (rightSlot) return rightSlot;

    if (user) {
      return (
        <div
          className={cn(
            'flex items-center gap-2.5',
            fullWidth && 'justify-between',
          )}
        >
          <Badge
            variant={user.role === 'instructor' ? 'burgundy' : 'brass'}
            size="md"
            className={cn(
              user.role === 'student' &&
                'bg-espresso-brown text-antique-brass-gold-light border-antique-brass-gold/40',
            )}
          >
            {user.role === 'instructor' ? 'Instructor' : 'Student'}
          </Badge>
          <Button
            variant="espresso"
            size="sm"
            onClick={handleSignOut}
            leftIcon={<LogOut className="h-3.5 w-3.5" />}
            className="focus-visible:ring-offset-deep-library-green"
          >
            Sign Out
          </Button>
        </div>
      );
    }

    return (
      <Button
        variant="primary"
        size={fullWidth ? 'md' : 'sm'}
        fullWidth={fullWidth}
        onClick={handleCta}
        rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
        className="focus-visible:ring-offset-deep-library-green"
      >
        {ctaLabel}
      </Button>
    );
  };

  return (
    <header
      ref={headerRef}
      className={cn(
        'sticky top-0 z-40 h-[72px] bg-library-pattern border-b border-antique-brass-gold/30 text-surface-container no-print',
        className,
      )}
    >
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <BrandLogo subtitle={brandSubtitle} />

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1.5">
          {effectiveNavItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                cn(
                  'relative px-3.5 py-2 rounded-lg text-sm font-medium transition-colors duration-150',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-antique-brass-gold',
                  isActive
                    ? 'text-antique-brass-gold-light bg-white/[0.06]'
                    : 'text-warm-parchment/85 hover:text-surface-container hover:bg-white/[0.05]',
                )
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  {isActive ? (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-3 -bottom-[1px] h-0.5 rounded-full bg-antique-brass-gold"
                    />
                  ) : null}
                </>
              )}
            </NavLink>
          ))}

          <div className="ml-3 pl-3 border-l border-antique-brass-gold/25">
            {renderRightControl(false)}
          </div>
        </nav>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={handleToggleMobile}
          aria-expanded={mobileOpen}
          aria-controls="mindmint-mobile-nav"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-antique-brass-gold/35 bg-deep-library-green-dark/60 text-surface-container transition-colors hover:border-antique-brass-gold hover:bg-deep-library-green-dark md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-antique-brass-gold"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen ? (
        <nav
          id="mindmint-mobile-nav"
          aria-label="Mobile navigation"
          className="md:hidden bg-library-pattern border-b border-antique-brass-gold/35 shadow-library-dark"
        >
          <div className="mx-auto max-w-6xl space-y-1.5 px-4 py-4">
            {effectiveNavItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setOpenedPath(null)}
                className={({ isActive }) =>
                  cn(
                    'flex items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-espresso-brown text-surface-container border border-antique-brass-gold/40'
                      : 'text-warm-parchment/90 hover:bg-white/[0.06] hover:text-surface-container',
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}

            <div className="pt-3 mt-2 border-t border-antique-brass-gold/20">
              {renderRightControl(true)}
            </div>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
