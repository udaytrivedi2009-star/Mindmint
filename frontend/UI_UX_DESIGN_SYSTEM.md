# Mindmint UI/UX Design System & Accessibility Notes

This document summarizes the visual design system, layout architecture, and accessibility standards applied across the 22-page Mindmint frontend (`frontend/src`).

## 1. Visual Language & Color Tokens

Configured in `tailwind.config.js` and `src/index.css`:

| Token | Hex | Primary Usage |
|---|---|---|
| `deep-library-green` | `#213C37` | Sidebars, top public bar, dark reading hall surfaces, primary headings |
| `espresso-brown` | `#3F2317` | Bookshelves, featured reading panels, book-cover frames, active sidebar items |
| `warm-parchment` | `#EFE5CA` | Primary page canvas, borrower's card, printable certificates, modals |
| `surface-container` | `#FAF0D5` | Cards, forms, data tables, header bars |
| `antique-brass-gold` | `#C69B4B` | Primary CTAs, progress bars, borders, focus rings, highlight accents |
| `muted-burgundy` | `#7A2638` | Timed exam badges, due-date stamps, validation alerts, destructive actions |
| `ink-charcoal` | `#161817` | Body copy, high-contrast labels, code blocks |

## 2. Typography Scale

- **Display & Editorial Headings (`Playfair Display`)**: Page titles, course titles, borrower's card, certificates.
- **UI, Forms & Body (`DM Sans`)**: Navigation links, form fields, tables, long-form reading paragraphs.
- **Monospace (`Source Code Pro`)**: Scholar/certificate IDs, due stamps, countdown timers, and lesson code snippets (`tabular-nums` applied to numeric readouts).

## 3. Portal Layouts & Responsive Breakpoints

- **Public Portal (`PublicLayout`)**: Sticky 72px header with desktop nav and `Escape`-dismissible mobile menu; skip-to-content link (`#main-content`).
- **Student Portal (`StudentLayout`)**: 256px sticky sidebar on `lg+` viewports, slide-out drawer on tablet/mobile (`Escape` + backdrop dismissal + body scroll lock), searchable top bar, and outside-click/keyboard-accessible Library Notices popover.
- **Admin Portal (`AdminLayout`)**: Authority sidebar + mobile drawer + responsive wrapping header + horizontally scrollable data tables.
- **Focused Views (`LessonReadingRoomPage`, `QuizExaminationPage`)**:
  - Mobile-first column ordering in the Reading Room places lesson content ahead of the Table of Contents on smaller viewports, paired with a reader text-size toggle (`Standard` / `Large`).
  - Timed examination runner includes mobile assessment switching, low-time urgency cues, and an explicit elapsed-time banner.

## 4. Interactive States & Accessibility

- **Empty States**: `EmptyState` recovery views on catalogue, shelf, student directory, course administration, and analytics screens.
- **Error States**: Route-wide React `ErrorBoundary` fallback with recovery actions (`Reload Page` / `Return Home`), plus field-level Zod validation hints on Sign In, Create Account, and Profile & Settings.
- **Success & Confirmation**: `aria-live="polite"` toast notifications (`ToastContainer`), `ConfirmationDialog` for destructive actions and exam submission, and accessible `Modal` dialogs with body scroll lock and `Escape` dismissal.
- **Motion & Print**: Respects `prefers-reduced-motion` and hides chrome (`.no-print`) when printing certificates.
