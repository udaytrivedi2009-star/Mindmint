export interface NavItem {
  label: string;
  to: string;
  end?: boolean;
}

export interface FooterLink {
  label: string;
  to: string;
}

export interface FooterSection {
  title: string;
  links: FooterLink[];
}

export const DEFAULT_PUBLIC_NAV_ITEMS: NavItem[] = [
  { label: 'Home', to: '/', end: true },
  { label: 'Explore Courses', to: '/courses' },
  { label: 'About', to: '/about' },
  { label: 'UI Kit', to: '/ui-kit' },
  { label: 'Sign In', to: '/login' },
];

export const DEFAULT_FOOTER_SECTIONS: FooterSection[] = [
  {
    title: 'Library',
    links: [
      { label: 'Explore Catalogue', to: '/courses' },
      { label: 'Student Portal', to: '/student' },
      { label: 'Administrator Portal', to: '/admin' },
    ],
  },
  {
    title: 'Account',
    links: [
      { label: 'Sign In', to: '/login' },
      { label: 'Create Account', to: '/register' },
      { label: 'Verify Certificate', to: '/verify' },
    ],
  },
];

