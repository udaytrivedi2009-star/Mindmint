# Mindmint — Learn • Practice • Grow

A complete, responsive **22-page** educational platform and academic digital library frontend built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS**, faithful to the **Mindmint Learning Platform UI/UX** design system.

> **Frontend-Only Scope:** This application runs entirely in the browser using local demonstration data and React Context state. No backend APIs, databases, real authentication, payment flows, or server-side file uploads are included.

---

## Table of Contents

- [Design Philosophy & Brand System](#design-philosophy--brand-system)
- [Technology Stack](#technology-stack)
- [All 22 Implemented Pages & Routes](#all-22-implemented-pages--routes)
- [Key Interactive Features](#key-interactive-features)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [Demo Data & Persistence](#demo-data--persistence)
- [Accessibility & Responsiveness](#accessibility--responsiveness)

---

## Design Philosophy & Brand System

Mindmint is styled around a **premium academic library + modern digital learning hall** aesthetic—calm, scholarly, structured, and distraction-free.

### Brand Color Palette

| Token | Name | Hex | Role |
|---|---|---|---|
| `deep-library-green` | Deep Library Green | `#213C37` | Primary navigation, sidebars, headers, dark portal backgrounds |
| `espresso-brown` | Espresso Brown | `#3F2317` | Bookshelves, featured reading panels, active nav accents |
| `warm-parchment` | Warm Parchment | `#EFE5CA` | Main page surfaces, borrower cards, certificates |
| `antique-brass-gold` | Antique Brass Gold | `#C69B4B` | Primary actions, progress bars, highlights, hairline borders |
| `muted-burgundy` | Muted Burgundy | `#7A2638` | Due-date stamps, exam emphasis, alerts, destructive actions |
| `ink-charcoal` | Ink Charcoal | `#161817` | Primary body copy, high-contrast headings, code blocks |

Additional surface tokens (`#FAF0D5`, `#ECE2C7`, `#FFFBFF`, `#1A3530`, `#CFC6AC`, `#4C4733`) are defined in `tailwind.config.js` and `src/index.css`.

### Typography

- **Headings & Editorial Titles:** `Playfair Display`
- **UI, Forms, Tables & Body Text:** `DM Sans`
- **IDs, Timers, Verification Codes & Code Snippets:** `Source Code Pro`

---

## Technology Stack

| Layer | Library / Tool | Version |
|---|---|---|
| UI Framework | React & React DOM | `^18.3.1` |
| Language | TypeScript (strict mode) | `^5.7.2` |
| Build Tool | Vite | `^6.0.6` |
| Routing | React Router DOM | `^7.1.1` |
| Styling | Tailwind CSS + `@tailwindcss/forms` | `^3.4.17` |
| Icons | Lucide React | `^0.468.0` |
| Charts & Analytics | Recharts | `^2.15.0` |
| Form Validation | React Hook Form + Zod + `@hookform/resolvers` | `^7.54.2` / `^3.24.1` |

---

## All 22 Implemented Pages & Routes

### Public & Authentication (Pages 01–03)

| # | Screen | Route | Description |
|---|---|---|---|
| 01 | **Mindmint — Home** | `/` | Hero reading hall banner, platform metrics, featured book-inspired course cards, how-it-works guide, scholar testimonials, FAQ accordion, and footer |
| 02 | **Sign In** | `/sign-in` | Validated sign-in form with password visibility toggle, demo role routing (student/admin), forgot-password info modal, and portal shortcuts |
| 03 | **Create Account** | `/create-account` | Validated registration card with study track selector, password confirmation, live 4-bar strength indicator, and honor code consent |

### Student Learning Portal (Pages 04–13)

| # | Screen | Route | Description |
|---|---|---|---|
| 04 | **Student Dashboard** | `/student/dashboard` | Personalized welcome, active course reading card with tick progress bar, Borrower's Card ledger, Espresso Brown bookshelf spines, due slips, Recharts weekly bar chart, and certificate preview |
| 05 | **Explore the Catalogue** | `/student/catalogue` | Searchable, filterable (subject, difficulty, enrollment status), and sortable course grid with empty-state recovery and one-click enrollment |
| 06 | **Course Details** | `/student/courses/:courseId` | Course hero banner, learning objectives, expandable chapter syllabus, prerequisites, completion requirements, shelf bookmarking, and direct lesson/quiz launch |
| 07 | **Lesson Reading Room** | `/student/lessons/:lessonId` | Distraction-free 3-column reading view with chapter table of contents, simulated lecture player, code blocks, completion toggle, bookmarking, margin notes, and study materials |
| 08 | **Quiz & Examination** | `/student/quiz` & `/student/quiz/:quizId` | Timed assessment runner with quiz switcher, 10-question navigator grid (answered/flagged/unanswered), review flagging, and submission confirmation dialog |
| 09 | **Quiz Results** | `/student/quiz-results` | Dynamically calculated score summary from submitted answers, pass/distinction status, time taken, and question-by-question explanations |
| 10 | **My Shelf** | `/student/my-shelf` | Personal bookshelf filtered by status tabs (`All`, `In Progress`, `Completed`, `Saved`) and text search, with continue/enroll/remove-bookmark actions |
| 11 | **Learning Progress** | `/student/progress` | KPI cards, per-course completion progress bars, strengths & focus areas, weekly goal tracking, and Recharts study minutes bar chart |
| 12 | **Certificates** | `/student/certificates` | Demonstration certificate showcase with printable modal preview, downloadable HTML certificate export, and locked in-progress course trackers |
| 13 | **Profile & Settings** | `/student/profile` | Zod-validated scholar profile editor, weekly study goal input, and notification/high-contrast reading preferences persisted to `localStorage` |

### Administrator Portal (Pages 14–22)

| # | Screen | Route | Description |
|---|---|---|---|
| 14 | **Admin Dashboard** | `/admin/dashboard` | Platform KPI cards, Recharts monthly enrollment trend chart, and recent platform activity feed |
| 15 | **Student Management** | `/admin/students` | Searchable, filterable, sortable, and paginated student directory with detail/edit modal and Activate/Suspend status toggles |
| 16 | **Course Management** | `/admin/courses` | Course table with status filtering, edit mode, publish/archive toggles, delete confirmation dialog, and course authoring form |
| 17 | **Lesson & Material Management** | `/admin/lessons` | Course selector, chapter structure tree (`+ Add Chapter`, `+ Add Lesson`), up/down lesson reordering, lesson editor, and local file attachment selector |
| 18 | **Quiz & Exam Management** | `/admin/exams` | Assessment list, create-assessment modal, and interactive Question Bank Editor (`+ Add Question`, option editing, correct answer selector) |
| 19 | **Results & Analytics** | `/admin/analytics` | Cohort KPI cards, Recharts Enrollments vs. Completions area chart, searchable/sortable results table, and real browser CSV export |
| 20 | **Certificate Management** | `/admin/certificates` | Certificate registry table, template preview modal, issue-demo-certificate modal, and Revoke/Reinstate confirmation dialogs |
| 21 | **Announcements & Notifications** | `/admin/announcements` | Compose-and-publish notice form with audience targeting, notice history feed, and removal controls (synced with the Student header bell popover) |
| 22 | **Admin Settings & Roles** | `/admin/settings` | Simulated administrator role & permission matrix, invite-administrator modal, platform academic preferences, and security audit log |

---

## Key Interactive Features

- **Centralized Frontend State:** Managed in `src/context/MindmintContext.tsx`, keeping courses, lessons, quizzes, students, certificates, announcements, and toast notifications synchronized across student and admin portals.
- **Real Quiz Scoring:** Answers submitted in `QuizExaminationPage` are evaluated against the active quiz's question bank in `MindmintContext`, producing live percentages, pass/fail outcomes, and per-question review feedback on `QuizResultsPage`.
- **Non-Sensitive Preference Persistence:** Only non-sensitive student UI preferences (reading mode, email reminder toggle, weekly goal hours, interests, and background) are persisted under `mindmint_demo_prefs_v1` in `localStorage`. Passwords and secrets are never stored.
- **Client-Side Exports:**
  - `ResultsAnalyticsPage` generates and downloads `mindmint-assessment-results-demo.csv`.
  - `CertificatesPage` generates and downloads a printable standalone HTML credential (`<CERT-ID>.html`) and supports `window.print()`.

---

## Project Structure

```text
MindMint/
├── index.html                        # Root HTML with Google Fonts (Playfair Display, DM Sans, Source Code Pro)
├── package.json                      # Scripts and dependencies
├── tailwind.config.js                # Brand colors, typography scale, spacing & radius tokens
├── tsconfig.json                     # Strict TypeScript configuration
├── vite.config.ts                    # Vite config with manual vendor/charts/forms/icons chunks
├── public/
│   └── assets/                       # Original Mindmint visual assets (logo, hero photo, covers, avatars)
└── src/
    ├── main.tsx                      # React entry point
    ├── App.tsx                       # Router configuration for all 22 routes + document title updater
    ├── index.css                     # CSS custom properties, Tailwind layers, .library-pattern, print rules
    ├── types/
    │   └── mindmint.ts               # TypeScript interfaces for courses, lessons, quizzes, users, admin entities
    ├── data/
    │   └── mockData.ts               # Consistent academic sample dataset across all 22 screens
    ├── context/
    │   └── MindmintContext.tsx       # Shared demo state provider and actions
    ├── layouts/
    │   ├── PublicLayout.tsx          # Public header/footer + mobile navigation menu
    │   ├── StudentLayout.tsx         # 256px Deep Library Green sidebar + mobile drawer + notification popover
    │   └── AdminLayout.tsx           # Admin Authority sidebar + mobile drawer + sign out
    ├── components/
    │   └── ui/                       # BrandMark, Breadcrumbs, CertificatePreview, ConfirmationDialog,
    │                                 # CourseCard, EmptyState, Modal, StatCard, StatusBadge, TickProgressBar, ToastContainer
    └── pages/
        ├── NotFoundPage.tsx          # Branded 404 page
        ├── public/                   # HomePage, SignInPage, CreateAccountPage
        ├── student/                  # 10 Student Portal pages (Dashboard through Profile & Settings)
        └── admin/                    # 9 Admin Portal pages (Overview through Settings & Roles)
```

---

## Getting Started

### Prerequisites

- **Node.js** 18+ (verified with Node `v25.1.0`)
- **npm** (verified with npm `11.6.2`)

### Installation & Local Development

1. Navigate to the project root:

   ```bash
   cd MindMint
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the Vite development server:

   ```bash
   npm run dev
   ```

4. Open the local URL shown in the terminal (typically `http://localhost:5173`).

---

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the Vite hot-reloading development server |
| `npm run typecheck` | Runs `tsc --noEmit` across all TypeScript files |
| `npm run build` | Type-checks with `tsc --noEmit` and builds production assets into `dist/` |
| `npm run preview` | Serves the production `dist/` bundle locally for verification |

---

## Demo Data & Persistence

- **Demo Scholar:** `Aarav Sharma` (`STU-2026-0412` / `aarav.sharma@mindmint.edu`)
- **Demo Administrator:** `Dr. Meera Kulkarni` (`Academic Dean`)
- **Sign-In Tip:** On `/sign-in`, use the **Student Login** or **Admin Login** selector tabs (or the direct portal buttons) to sign in to the corresponding portal.

---

## Accessibility & Responsiveness

- Semantic landmarks (`<header>`, `<nav>`, `<main>`, `<aside>`, `<footer>`), labeled form inputs, accessible icon-button `aria-label`s, `aria-live` status toasts, `Escape`-dismissible modals, visible focus rings, and `prefers-reduced-motion` CSS support.
- Responsive layouts tested across **1440px** (desktop), **1024px** (laptop), **768px** (tablet), and **390px** (mobile) viewports with collapsible slide-out navigation drawers and horizontally scrollable data tables.
