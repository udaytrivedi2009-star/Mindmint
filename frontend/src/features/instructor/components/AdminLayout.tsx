import { useEffect, useState, type ReactNode } from 'react';
import { Home, LogOut, Menu, Plus, X } from 'lucide-react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { BrandLogo } from '../../../components/layout/BrandLogo';
import { Button } from '../../../components/ui/Button';
import { cn } from '../../../components/ui/cn';
import { useAuth } from '../../../hooks/useAuth';
import { ROUTES } from '../../../routes/paths';
import { ADMIN_NAV_ITEMS, ADMIN_PAGE_META } from '../adminNavigation';

export interface AdminLayoutProps {
  children?: ReactNode;
  /** Optional custom header title overriding route metadata */
  title?: string;
  /** Optional custom header actions overriding the default + Create Course CTA */
  headerActions?: ReactNode;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'IN';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

/**
 * Mindmint Instructor / Admin Dashboard Shell:
 * - 256px sticky Deep Library Green authority sidebar on `lg+` viewports
 * - Tablet/mobile slide-out drawer with Escape, backdrop dismissal, and body scroll lock
 * - Responsive wrapping Surface Container header bar with Create Course CTA & scholar pill
 */
export function AdminLayout({ children, title, headerActions }: AdminLayoutProps) {
  const [openedPath, setOpenedPath] = useState<string | null>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const mobileDrawerOpen = openedPath === location.pathname;
  const pageMeta = ADMIN_PAGE_META[location.pathname] ?? {
    title: 'Instructor Portal',
  };
  const resolvedTitle = title ?? pageMeta.title;

  // Escape dismissal & body scroll lock when mobile drawer is open
  useEffect(() => {
    if (!mobileDrawerOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenedPath(null);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileDrawerOpen]);

  const handleSignOut = () => {
    setOpenedPath(null);
    logout();
    navigate(ROUTES.login);
  };

  const renderSidebarContent = (isMobile = false) => (
    <div className="flex h-full flex-col justify-between px-4 py-5">
      <div className="space-y-6">
        <div className="flex items-center justify-between gap-2 px-1">
          <BrandLogo to={ROUTES.adminDashboard} subtitle="ADMIN AUTHORITY" />
          {isMobile ? (
            <button
              type="button"
              onClick={() => setOpenedPath(null)}
              aria-label="Close authority sidebar"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-antique-brass-gold/30 text-surface-container hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-antique-brass-gold"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : null}
        </div>

        <nav aria-label="Instructor authority navigation" className="space-y-1">
          {ADMIN_NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setOpenedPath(null)}
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors duration-150',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-antique-brass-gold',
                    isActive
                      ? 'bg-espresso-brown text-surface-container border border-antique-brass-gold/40 shadow-sm'
                      : 'text-warm-parchment/85 border border-transparent hover:bg-white/[0.06] hover:text-surface-container',
                  )
                }
              >
                <Icon className="h-4 w-4 shrink-0 text-antique-brass-gold-light" aria-hidden="true" />
                <span className="truncate">{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Bottom Authority Actions */}
      <div className="space-y-1.5 border-t border-antique-brass-gold/20 pt-4">
        <Link
          to={ROUTES.home}
          onClick={() => setOpenedPath(null)}
          className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-warm-parchment/80 transition-colors hover:bg-white/[0.06] hover:text-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-antique-brass-gold"
        >
          <Home className="h-4 w-4 shrink-0 text-antique-brass-gold-light/80" aria-hidden="true" />
          <span>Library Home</span>
        </Link>

        <button
          type="button"
          onClick={handleSignOut}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm font-medium text-warm-parchment/80 transition-colors hover:bg-muted-burgundy/30 hover:text-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-antique-brass-gold"
        >
          <LogOut className="h-4 w-4 shrink-0 text-antique-brass-gold-light/80" aria-hidden="true" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-warm-parchment text-ink-charcoal">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      {/* Desktop 256px Sticky Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 bg-library-pattern border-r border-antique-brass-gold/25 no-print">
        <div className="sticky top-0 h-screen overflow-y-auto">{renderSidebarContent(false)}</div>
      </aside>

      {/* Mobile / Tablet Slide-out Drawer */}
      {mobileDrawerOpen ? (
        <div className="fixed inset-0 z-50 flex lg:hidden no-print">
          <div
            className="fixed inset-0 bg-ink-charcoal/60 backdrop-blur-[1px]"
            aria-hidden="true"
            onClick={() => setOpenedPath(null)}
          />
          <aside
            aria-label="Mobile authority navigation"
            className="relative z-10 h-full w-64 max-w-[82vw] overflow-y-auto bg-library-pattern border-r border-antique-brass-gold/35 shadow-library-dark"
          >
            {renderSidebarContent(true)}
          </aside>
        </div>
      ) : null}

      {/* Main Content Shell */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Responsive Wrapping Authority Header */}
        <header className="sticky top-0 z-30 border-b border-parchment-border bg-surface-container/95 backdrop-blur-sm no-print">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setOpenedPath(location.pathname)}
                aria-expanded={mobileDrawerOpen}
                aria-label="Open authority navigation"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-parchment-border bg-warm-parchment text-deep-library-green hover:border-antique-brass-gold lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-antique-brass-gold"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>

              <div className="min-w-0">
                <h1 className="truncate font-serif text-xl sm:text-2xl font-semibold text-deep-library-green">
                  {resolvedTitle}
                </h1>
                {pageMeta.subtitle ? (
                  <p className="hidden sm:block truncate text-xs text-ink-charcoal-subtle">
                    {pageMeta.subtitle}
                  </p>
                ) : null}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {headerActions ?? (
                <Link to={ROUTES.adminCourses}>
                  <Button variant="primary" size="sm" leftIcon={<Plus className="h-4 w-4" />}>
                    Create Course
                  </Button>
                </Link>
              )}

              {user ? (
                <Link
                  to={ROUTES.profile}
                  className="inline-flex items-center gap-2.5 rounded-lg border border-parchment-border bg-warm-parchment/75 px-2.5 py-1.5 transition-colors hover:border-antique-brass-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-antique-brass-gold"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-deep-library-green text-[11px] font-semibold text-surface-container">
                    {getInitials(user.fullName)}
                  </span>
                  <span className="hidden sm:block text-left leading-tight">
                    <span className="block text-xs font-semibold text-deep-library-green">
                      {user.fullName}
                    </span>
                    <span className="block font-mono text-[10px] text-ink-charcoal-subtle">
                      {user.scholarId}
                    </span>
                  </span>
                </Link>
              ) : null}
            </div>
          </div>
        </header>

        <main
          id="main-content"
          tabIndex={-1}
          className="flex-1 mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 sm:py-8 focus:outline-none"
        >
          {children ?? <Outlet />}
        </main>
      </div>
    </div>
  );
}

