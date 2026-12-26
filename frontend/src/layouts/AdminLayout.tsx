import React, { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  Award,
  BarChart2,
  BookOpen,
  ClipboardList,
  LayoutDashboard,
  Library,
  LogOut,
  Megaphone,
  Menu,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react';
import { BrandMark } from '../components/ui/BrandMark';
import { useMindmint } from '../context/MindmintContext';

interface AdminLayoutProps {
  children: React.ReactNode;
  title: string;
  headerRight?: React.ReactNode;
}

const ADMIN_NAV = [
  { label: 'Overview', to: '/admin/dashboard', icon: LayoutDashboard },
  { label: 'Students', to: '/admin/students', icon: Users },
  { label: 'Courses', to: '/admin/courses', icon: BookOpen },
  { label: 'Lessons & Materials', to: '/admin/lessons', icon: Library },
  { label: 'Quizzes & Exams', to: '/admin/exams', icon: ClipboardList },
  { label: 'Results & Analytics', to: '/admin/analytics', icon: BarChart2 },
  { label: 'Certificates', to: '/admin/certificates', icon: Award },
  { label: 'Announcements', to: '/admin/announcements', icon: Megaphone },
  { label: 'Settings & Roles', to: '/admin/settings', icon: ShieldCheck },
];

export const AdminLayout: React.FC<AdminLayoutProps> = ({ children, title, headerRight }) => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { signOutDemo } = useMindmint();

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

  const sidebarContent = (
    <div className="flex flex-col justify-between h-full p-gutter-lg">
      <div className="flex flex-col gap-gutter-lg">
        <div className="flex items-center justify-between pb-gutter-md border-b border-antique-brass-gold/30">
          <BrandMark to="/" subtitle="Admin Authority" />
          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            aria-label="Close admin menu"
            className="lg:hidden inline-flex items-center justify-center w-8 h-8 rounded border border-antique-brass-gold/40 text-warm-parchment"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <nav aria-label="Admin portal navigation" className="flex flex-col gap-1">
          {ADMIN_NAV.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setDrawerOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-gutter-sm px-gutter-md py-2 rounded font-label text-label-md transition-colors duration-state-change ${
                    isActive
                      ? 'bg-espresso-brown text-antique-brass-gold border border-antique-brass-gold/60'
                      : 'text-warm-parchment/90 hover:bg-surface-dark hover:text-antique-brass-gold'
                  }`
                }
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="pt-gutter-md border-t border-antique-brass-gold/30 flex flex-col gap-1">
        <Link
          to="/"
          onClick={() => {
            signOutDemo();
            setDrawerOpen(false);
          }}
          className="flex items-center gap-gutter-sm px-gutter-md py-1.5 rounded text-warm-parchment/85 hover:text-warm-parchment font-label text-label-md"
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
      <aside className="w-64 shrink-0 bg-deep-library-green library-pattern text-on-deep-library-green border-r border-antique-brass-gold/40 min-h-screen hidden lg:block sticky top-0 h-screen overflow-y-auto">
        {sidebarContent}
      </aside>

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
        <header className="bg-surface-container border-b border-outline-variant min-h-[68px] py-2 px-gutter-md lg:px-gutter-lg flex flex-wrap items-center justify-between gap-gutter-sm md:gap-gutter-md sticky top-0 z-20">
          <div className="flex items-center gap-gutter-sm min-w-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Toggle admin navigation"
              aria-expanded={drawerOpen}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-outline-variant text-deep-library-green shrink-0"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="font-headline text-headline-sm md:text-headline-md text-deep-library-green truncate">
              {title}
            </h1>
          </div>

          <div className="flex items-center gap-gutter-sm md:gap-gutter-md shrink-0">
            {headerRight ?? (
              <div className="flex items-center gap-gutter-sm">
                <img
                  src="/assets/stitch-ccaa6d185b.jpg"
                  alt="Dr. Meera Kulkarni"
                  className="w-8 h-8 rounded-full object-cover border border-antique-brass-gold"
                />
                <div className="hidden sm:flex flex-col">
                  <span className="font-label text-label-md text-deep-library-green leading-tight">
                    Dr. Meera Kulkarni
                  </span>
                  <span className="font-body text-label-sm text-muted leading-tight">
                    Academic Dean
                  </span>
                </div>
              </div>
            )}
          </div>
        </header>

        <main id="main-content" className="flex-1">{children}</main>
      </div>
    </div>
  );
};
