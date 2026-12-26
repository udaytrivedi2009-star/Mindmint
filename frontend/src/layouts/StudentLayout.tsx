import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  Award,
  BarChart3,
  Bell,
  Compass,
  HelpCircle,
  LayoutDashboard,
  Library,
  LogOut,
  Menu,
  Search,
  Settings,
  User,
  X,
} from 'lucide-react';
import { BrandMark } from '../components/ui/BrandMark';
import { useMindmint } from '../context/MindmintContext';

interface StudentLayoutProps {
  children: React.ReactNode;
  headerTitle?: string;
  headerLeftSlot?: React.ReactNode;
  headerRightSlot?: React.ReactNode;
  showSearch?: boolean;
  searchValue?: string;
  onSearchChange?: (val: string) => void;
  searchPlaceholder?: string;
  mainVariant?: 'parchment' | 'green';
}

const STUDENT_NAV = [
  { label: 'Dashboard', to: '/student/dashboard', icon: LayoutDashboard },
  { label: 'Explore Courses', to: '/student/catalogue', icon: Compass },
  { label: 'My Shelf', to: '/student/my-shelf', icon: Library },
  { label: 'Progress', to: '/student/progress', icon: BarChart3 },
  { label: 'Quizzes', to: '/student/quiz', icon: HelpCircle },
  { label: 'Certificates', to: '/student/certificates', icon: Award },
  { label: 'Profile', to: '/student/profile', icon: User },
  { label: 'Settings', to: '/student/profile#settings', icon: Settings },
];

export const StudentLayout: React.FC<StudentLayoutProps> = ({
  children,
  headerTitle,
  headerLeftSlot,
  headerRightSlot,
  showSearch = false,
  searchValue,
  onSearchChange,
  searchPlaceholder = 'Search courses, chapters, or study notes...',
  mainVariant = 'parchment',
}) => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [localSearch, setLocalSearch] = useState('');
  const { studentProfile, announcements, signOutDemo } = useMindmint();
  const [notifOpen, setNotifOpen] = useState(false);
  const [noticesSeenCount, setNoticesSeenCount] = useState(0);
  const notifContainerRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const navigate = useNavigate();

  const unreadCount = Math.max(0, announcements.length - noticesSeenCount);

  useEffect(() => {
    if (!drawerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [drawerOpen]);

  useEffect(() => {
    if (!notifOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setNotifOpen(false);
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (notifContainerRef.current && !notifContainerRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [notifOpen]);

  const handleGlobalSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!onSearchChange && localSearch.trim()) {
      navigate(`/student/catalogue?q=${encodeURIComponent(localSearch.trim())}`);
    }
  };

  const isNavItemActive = (to: string) => {
    if (to.includes('#settings')) {
      return location.pathname === '/student/profile' && location.hash === '#settings';
    }
    if (to === '/student/profile') {
      return location.pathname === '/student/profile' && location.hash !== '#settings';
    }
    if (to === '/student/catalogue') {
      return (
        location.pathname === '/student/catalogue' ||
        location.pathname.startsWith('/student/courses')
      );
    }
    return location.pathname === to;
  };

  const sidebarContent = (
    <div className="flex flex-col justify-between h-full p-gutter-lg">
      <div className="flex flex-col gap-gutter-xl">
        <div className="flex items-center justify-between pb-gutter-md border-b border-antique-brass-gold/30">
          <BrandMark to="/" />
          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            aria-label="Close navigation drawer"
            className="lg:hidden inline-flex items-center justify-center w-8 h-8 rounded border border-antique-brass-gold/40 text-warm-parchment"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <nav aria-label="Student portal navigation" className="flex flex-col gap-gutter-xs">
          {STUDENT_NAV.map((item) => {
            const Icon = item.icon;
            const active = isNavItemActive(item.to);
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setDrawerOpen(false)}
                className={`flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded font-label text-label-lg transition-colors duration-state-change ${
                  active
                    ? 'bg-espresso-brown text-antique-brass-gold border border-antique-brass-gold/60'
                    : 'text-warm-parchment/90 hover:bg-surface-dark hover:text-antique-brass-gold'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="pt-gutter-md border-t border-antique-brass-gold/30 flex flex-col gap-gutter-xs">
        <Link
          to="/"
          onClick={() => {
            signOutDemo();
            setDrawerOpen(false);
          }}
          className="flex items-center gap-gutter-sm px-gutter-md py-gutter-xs rounded text-warm-parchment/85 hover:text-warm-parchment font-label text-label-md"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          <span>Sign Out</span>
        </Link>
      </div>
    </div>
  );

  return (
    <div className="bg-warm-parchment text-ink-charcoal font-body min-h-screen flex">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      {/* Desktop Sidebar */}
      <aside className="w-64 shrink-0 bg-deep-library-green library-pattern text-on-deep-library-green border-r border-antique-brass-gold/40 min-h-screen hidden lg:block sticky top-0 h-screen overflow-y-auto">
        {sidebarContent}
      </aside>

      {/* Mobile Slide-Out Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-40 lg:hidden flex">
          <div
            className="fixed inset-0 bg-ink-charcoal/65"
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-50 w-64 max-w-[85vw] bg-deep-library-green library-pattern text-on-deep-library-green border-r border-antique-brass-gold/40 h-full overflow-y-auto">
            {sidebarContent}
          </aside>
        </div>
      )}

      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-surface-container border-b border-outline-variant min-h-[68px] py-2 px-gutter-md lg:px-gutter-lg flex items-center justify-between gap-gutter-sm md:gap-gutter-md sticky top-0 z-20">
          <div className="flex items-center gap-gutter-sm md:gap-gutter-md flex-1 min-w-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Toggle navigation"
              aria-expanded={drawerOpen}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-outline-variant text-deep-library-green shrink-0"
            >
              <Menu className="w-5 h-5" />
            </button>

            {showSearch ? (
              <form onSubmit={handleGlobalSearchSubmit} className="relative flex-1 max-w-xl">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted pointer-events-none" />
                <input
                  type="search"
                  aria-label={searchPlaceholder}
                  value={searchValue !== undefined ? searchValue : localSearch}
                  onChange={(e) =>
                    onSearchChange ? onSearchChange(e.target.value) : setLocalSearch(e.target.value)
                  }
                  placeholder={searchPlaceholder}
                  className="w-full min-h-[40px] pl-10 pr-gutter-md rounded bg-surface-container-high text-ink-charcoal border border-outline-variant focus:border-deep-library-green focus:ring-1 focus:ring-deep-library-green font-body text-body-md"
                />
              </form>
            ) : headerLeftSlot ? (
              headerLeftSlot
            ) : (
              <h1 className="font-headline text-headline-sm md:text-headline-md text-deep-library-green truncate">
                {headerTitle}
              </h1>
            )}
          </div>

          <div className="flex items-center gap-gutter-sm md:gap-gutter-md shrink-0">
            {headerRightSlot ? (
              headerRightSlot
            ) : (
              <>
                <div className="relative" ref={notifContainerRef}>
                  <button
                    type="button"
                    onClick={() => {
                      setNotifOpen((v) => !v);
                      setNoticesSeenCount(announcements.length);
                    }}
                    aria-label={
                      unreadCount > 0 ? `Notifications (${unreadCount} unread)` : 'Notifications'
                    }
                    aria-expanded={notifOpen}
                    className="relative inline-flex items-center justify-center w-10 h-10 rounded border border-outline-variant bg-surface-container-high text-deep-library-green hover:border-antique-brass-gold transition-colors"
                  >
                    <Bell className="w-4 h-4" />
                    {unreadCount > 0 && (
                      <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-muted-burgundy text-on-muted-burgundy font-label text-[10px] leading-[18px] text-center tabular-nums">
                        {unreadCount}
                      </span>
                    )}
                  </button>
                  {notifOpen && (
                    <div
                      role="region"
                      aria-label="Library Notices"
                      className="animate-surface-enter absolute right-0 mt-2 w-80 max-w-[calc(100vw-2rem)] bg-warm-parchment border-2 border-antique-brass-gold rounded-lg shadow-lg p-gutter-md z-30"
                    >
                      <div className="flex items-center justify-between border-b border-outline-variant pb-2 mb-2">
                        <span className="font-headline text-title-md text-deep-library-green">
                          Library Notices
                        </span>
                        <button
                          type="button"
                          onClick={() => setNotifOpen(false)}
                          className="font-label text-label-sm text-muted hover:text-ink-charcoal"
                        >
                          Close
                        </button>
                      </div>
                      {announcements.length > 0 ? (
                        <ul className="flex flex-col gap-2">
                          {announcements.slice(0, 3).map((ann) => (
                            <li
                              key={ann.id}
                              className="p-2 rounded bg-surface-container border border-outline-variant text-left"
                            >
                              <p className="font-label text-label-md text-deep-library-green">
                                {ann.title}
                              </p>
                              <p className="font-body text-body-sm text-ink-charcoal/85 mt-0.5 line-clamp-2">
                                {ann.message}
                              </p>
                              <p className="font-body text-body-sm text-muted mt-1">
                                {ann.publishedAt} · {ann.audience}
                              </p>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="font-body text-body-sm text-muted py-2">
                          No active library notices.
                        </p>
                      )}
                    </div>
                  )}
                </div>

                <Link
                  to="/student/profile"
                  className="flex items-center gap-gutter-sm pl-gutter-sm pr-gutter-md py-1 rounded border border-outline-variant bg-surface-container-high hover:border-antique-brass-gold"
                >
                  <img
                    src={studentProfile.avatar}
                    alt={studentProfile.name}
                    className="w-8 h-8 rounded-full object-cover border border-antique-brass-gold"
                  />
                  <div className="hidden sm:flex flex-col text-left">
                    <span className="font-label text-label-md text-deep-library-green leading-tight">
                      {studentProfile.name}
                    </span>
                    <span className="font-body text-label-sm text-muted leading-tight">
                      Scholar
                    </span>
                  </div>
                </Link>
              </>
            )}
          </div>
        </header>

        <main
          id="main-content"
          className={`flex-1 ${
            mainVariant === 'green' ? 'bg-deep-library-green library-pattern' : 'bg-warm-parchment'
          }`}
        >
          {children}
        </main>
      </div>
    </div>
  );
};
