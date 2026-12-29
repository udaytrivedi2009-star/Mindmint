import type { ReactNode } from 'react';
import { Outlet } from 'react-router-dom';
import { cn } from '../ui/cn';
import { Footer, type FooterProps } from './Footer';
import { Navbar, type NavbarProps } from './Navbar';

export type MainLayoutWidth = 'contained' | 'wide' | 'full';

export interface MainLayoutProps {
  /** Page content; falls back to React Router <Outlet /> when used as a route layout */
  children?: ReactNode;
  /** Controls horizontal constraint of the main region */
  maxWidth?: MainLayoutWidth;
  /** Optional props forwarded to Navbar */
  navbarProps?: NavbarProps;
  /** Optional props forwarded to Footer */
  footerProps?: FooterProps;
  /** Extra classes applied to the <main> element */
  mainClassName?: string;
}

const WIDTH_CLASSES: Record<MainLayoutWidth, string> = {
  contained: 'mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-12',
  wide: 'mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-12',
  full: 'w-full',
};

/**
 * Primary Mindmint page layout pairing the accessible skip-to-content link,
 * sticky Deep Library Green Navbar, Warm Parchment main canvas, and Footer.
 */
export function MainLayout({
  children,
  maxWidth = 'contained',
  navbarProps,
  footerProps,
  mainClassName,
}: MainLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-warm-parchment text-ink-charcoal">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Navbar {...navbarProps} />

      <main
        id="main-content"
        tabIndex={-1}
        className={cn('flex-1 focus:outline-none', WIDTH_CLASSES[maxWidth], mainClassName)}
      >
        {children ?? <Outlet />}
      </main>

      <Footer {...footerProps} />
    </div>
  );
}

