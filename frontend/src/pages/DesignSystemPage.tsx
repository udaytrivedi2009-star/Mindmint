import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Lock,
  Mail,
  Search,
  Trash2,
} from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Input,
  Select,
  Textarea,
} from '../components/ui';
import { MINDMINT_COLORS } from '../theme';

const PALETTE_SWATCHES = [
  {
    name: 'Deep Library Green',
    token: 'deep-library-green',
    hex: MINDMINT_COLORS.deepLibraryGreen,
    usage: 'Sidebars, top public bar, dark reading hall surfaces, primary headings',
    darkText: false,
  },
  {
    name: 'Espresso Brown',
    token: 'espresso-brown',
    hex: MINDMINT_COLORS.espressoBrown,
    usage: 'Bookshelves, featured reading panels, book-cover frames, active sidebar items',
    darkText: false,
  },
  {
    name: 'Warm Parchment',
    token: 'warm-parchment',
    hex: MINDMINT_COLORS.warmParchment,
    usage: 'Primary page canvas, borrower’s card, printable certificates, modals',
    darkText: true,
  },
  {
    name: 'Surface Container',
    token: 'surface-container',
    hex: MINDMINT_COLORS.surfaceContainer,
    usage: 'Cards, forms, data tables, header bars',
    darkText: true,
  },
  {
    name: 'Antique Brass Gold',
    token: 'antique-brass-gold',
    hex: MINDMINT_COLORS.antiqueBrassGold,
    usage: 'Primary CTAs, progress bars, borders, focus rings, highlight accents',
    darkText: true,
  },
  {
    name: 'Muted Burgundy',
    token: 'muted-burgundy',
    hex: MINDMINT_COLORS.mutedBurgundy,
    usage: 'Timed exam badges, due-date stamps, validation alerts, destructive actions',
    darkText: false,
  },
  {
    name: 'Ink Charcoal',
    token: 'ink-charcoal',
    hex: MINDMINT_COLORS.inkCharcoal,
    usage: 'Body copy, high-contrast labels, code blocks',
    darkText: false,
  },
] as const;

/**
 * Interactive Mindmint Design System & UI Component Kit showcase page.
 */
export function DesignSystemPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [email, setEmail] = useState('aarav.sharma@mindmint.edu');
  const [password, setPassword] = useState('mindmint-scholar-2026');
  const [studyTrack, setStudyTrack] = useState('computer-science');
  const [marginNote, setMarginNote] = useState(
    'Always place the 4-argument error handler after all route definitions.',
  );
  const [emailError, setEmailError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [savedFeedback, setSavedFeedback] = useState('');

  const handleFormSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSavedFeedback('');

    if (!email.trim() || !email.includes('@')) {
      setEmailError('Please enter a valid academic email address.');
      return;
    }

    setEmailError('');
    setIsSubmitting(true);
    window.setTimeout(() => {
      setIsSubmitting(false);
      setSavedFeedback('Scholar preferences saved to your library card.');
    }, 650);
  };

  return (
    <div className="space-y-12">
      <div className="space-y-3">
        <Badge variant="brass" mono size="md">
          MINDMINT UI KIT
        </Badge>
        <h1 className="text-3xl sm:text-4xl font-semibold">
          Global Theme, Typography &amp; Reusable UI Components
        </h1>
        <p className="max-w-2xl text-sm sm:text-base text-ink-charcoal-muted">
          Core color tokens, typography scale, and reusable <code>Button</code>,{' '}
          <code>Input</code>, <code>Select</code>, <code>Textarea</code>, and <code>Card</code>{' '}
          components rendered inside <code>MainLayout</code>.
        </p>
      </div>

      {/* 1. Color Palette */}
      <section aria-labelledby="palette-heading" className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 id="palette-heading" className="text-2xl font-semibold">
              1. Visual Language &amp; Color Tokens
            </h2>
            <p className="mt-1 text-sm text-ink-charcoal-muted">
              Configured in <code>tailwind.config.js</code>, <code>src/index.css</code>, and{' '}
              <code>src/theme/tokens.ts</code>.
            </p>
          </div>
          <Badge variant="outline" mono size="md">
            7 Core Tokens
          </Badge>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PALETTE_SWATCHES.map((swatch) => (
            <Card key={swatch.token} variant="surface" padding="sm" className="overflow-hidden">
              <div
                className="mb-3 flex h-20 items-end justify-between rounded-lg border border-black/10 p-3"
                style={{ backgroundColor: swatch.hex }}
              >
                <span
                  className={`font-mono text-xs font-semibold ${
                    swatch.darkText ? 'text-ink-charcoal' : 'text-surface-container'
                  }`}
                >
                  {swatch.hex}
                </span>
              </div>
              <h3 className="font-serif text-base font-semibold text-deep-library-green">
                {swatch.name}
              </h3>
              <p className="mt-0.5 font-mono text-[11px] text-ink-charcoal-subtle">
                {swatch.token}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-ink-charcoal-muted">
                {swatch.usage}
              </p>
            </Card>
          ))}
        </div>
      </section>

      <hr className="library-divider" />

      {/* 2. Typography Scale */}
      <section aria-labelledby="typography-heading" className="space-y-5">
        <div>
          <h2 id="typography-heading" className="text-2xl font-semibold">
            2. Typography Scale
          </h2>
          <p className="mt-1 text-sm text-ink-charcoal-muted">
            Playfair Display for editorial headings, DM Sans for UI &amp; reading copy, and Source
            Code Pro with <code>tabular-nums</code> for IDs, timers, and code blocks.
          </p>
        </div>

        <Card variant="surface" padding="lg">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="space-y-2">
              <Badge variant="brass">Playfair Display</Badge>
              <p className="font-serif text-3xl font-semibold text-deep-library-green">
                A Better Way to Learn
              </p>
              <p className="text-xs text-ink-charcoal-muted">
                Page titles, course volumes, borrower’s card, and certificates.
              </p>
            </div>
            <div className="space-y-2">
              <Badge variant="green">DM Sans</Badge>
              <p className="font-sans text-base leading-relaxed text-ink-charcoal">
                Structured academic volumes designed for calm, distraction-free study sessions.
              </p>
              <p className="text-xs text-ink-charcoal-muted">
                Navigation links, form fields, tables, and long-form reading paragraphs.
              </p>
            </div>
            <div className="space-y-2">
              <Badge variant="espresso" mono>
                Source Code Pro
              </Badge>
              <div className="flex flex-wrap gap-2 pt-1">
                <Badge variant="outline" mono size="md">
                  STU-2026-0412
                </Badge>
                <Badge variant="burgundy" mono size="md">
                  <Clock className="h-3 w-3" aria-hidden="true" />
                  14:32
                </Badge>
              </div>
              <pre className="text-xs">
                <code>{`app.use((err, req, res, next) => {\n  res.status(err.statusCode || 500);\n});`}</code>
              </pre>
            </div>
          </div>
        </Card>
      </section>

      <hr className="library-divider" />

      {/* 3. Reusable Button Component */}
      <section aria-labelledby="buttons-heading" className="space-y-5">
        <div>
          <h2 id="buttons-heading" className="text-2xl font-semibold">
            3. Button Component
          </h2>
          <p className="mt-1 text-sm text-ink-charcoal-muted">
            Supports 7 Mindmint variants, 3 sizes, icons, full-width layouts, and loading states.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Card variant="surface" padding="md">
            <CardHeader divided>
              <CardTitle>Parchment Surface Variants</CardTitle>
              <CardDescription>
                Primary CTAs, secondary library actions, subtle outlines, and burgundy alerts.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap items-center gap-3">
                <Button variant="primary" leftIcon={<BookOpen className="h-4 w-4" />}>
                  Continue Reading
                </Button>
                <Button variant="secondary" rightIcon={<ArrowRight className="h-4 w-4" />}>
                  Next Question
                </Button>
                <Button variant="outline">Mark for Review</Button>
                <Button variant="ghost">Reset Filters</Button>
                <Button variant="danger" leftIcon={<Trash2 className="h-4 w-4" />}>
                  Delete Draft
                </Button>
                <Button variant="danger-outline">Revoke Certificate</Button>
              </div>

              <div className="pt-3 border-t border-parchment-border/70 flex flex-wrap items-center gap-3">
                <Button variant="primary" size="sm">
                  Small Action
                </Button>
                <Button variant="primary" size="md">
                  Medium Action
                </Button>
                <Button variant="primary" size="lg">
                  Large Action
                </Button>
                <Button variant="secondary" isLoading loadingText="Saving...">
                  Save Note
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card variant="espresso" padding="md">
            <CardHeader divided className="border-antique-brass-gold/25">
              <CardTitle>Dark Reading Hall &amp; Bookshelf Actions</CardTitle>
              <CardDescription className="text-warm-parchment/80">
                High-contrast Antique Brass Gold and Espresso buttons on dark study panels.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap items-center gap-3">
                <Button variant="primary" leftIcon={<BookOpen className="h-4 w-4" />}>
                  Continue Learning
                </Button>
                <Button variant="espresso">View Syllabus</Button>
                <Button variant="espresso" size="sm">
                  Retry Quiz
                </Button>
              </div>
              <p className="text-xs leading-relaxed text-warm-parchment/75">
                All buttons preserve accessible 2px Antique Brass Gold focus rings and respect{' '}
                <code className="bg-espresso-brown-dark text-surface-container">
                  prefers-reduced-motion
                </code>
                .
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      <hr className="library-divider" />

      {/* 4. Reusable Input, Select & Textarea Components */}
      <section aria-labelledby="inputs-heading" className="space-y-5">
        <div>
          <h2 id="inputs-heading" className="text-2xl font-semibold">
            4. Input, Select &amp; Textarea Components
          </h2>
          <p className="mt-1 text-sm text-ink-charcoal-muted">
            Accessible field chrome with labels, optional tags, password toggles, search icons, and
            Muted Burgundy validation states.
          </p>
        </div>

        <Card variant="surface" padding="lg">
          <form onSubmit={handleFormSubmit} className="space-y-5" noValidate>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <Input
                label="Catalogue Search"
                placeholder="Search by course title, subject, or instructor..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                leftIcon={<Search className="h-4 w-4" />}
                helperText="Try typing a course name or scholar ID."
              />

              <Select
                label="Primary Study Track"
                optional
                value={studyTrack}
                onChange={(e) => setStudyTrack(e.target.value)}
              >
                <option value="computer-science">Computer Science</option>
                <option value="software-engineering">Software Engineering</option>
                <option value="design-craft">UI/UX Design Craft</option>
                <option value="artificial-intelligence">Artificial Intelligence</option>
              </Select>

              <Input
                label="Academic Email Address"
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (emailError) setEmailError('');
                }}
                leftIcon={<Mail className="h-4 w-4" />}
                error={emailError}
                success={!emailError && savedFeedback ? 'Verified scholar email.' : undefined}
              />

              <Input
                label="Password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                leftIcon={<Lock className="h-4 w-4" />}
                helperText="Click the eye icon to toggle password visibility."
              />
            </div>

            <Textarea
              label="Margin Notes"
              rows={3}
              value={marginNote}
              onChange={(e) => setMarginNote(e.target.value)}
              helperText="Personal reading annotations synced with Lesson 4.3."
            />

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-parchment-border/80">
              <div className="flex items-center gap-2 text-xs">
                {savedFeedback ? (
                  <span className="inline-flex items-center gap-1.5 font-medium text-deep-library-green">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    {savedFeedback}
                  </span>
                ) : (
                  <span className="text-ink-charcoal-subtle">
                    Clear the email field and submit to preview Muted Burgundy validation.
                  </span>
                )}
              </div>
              <div className="flex items-center gap-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setEmail('');
                    setEmailError('Please enter a valid academic email address.');
                    setSavedFeedback('');
                  }}
                >
                  Trigger Validation Error
                </Button>
                <Button type="submit" variant="primary" isLoading={isSubmitting} loadingText="Saving...">
                  Save Changes
                </Button>
              </div>
            </div>
          </form>
        </Card>
      </section>

      <hr className="library-divider" />

      {/* 5. Reusable Card Component */}
      <section aria-labelledby="cards-heading" className="space-y-5">
        <div>
          <h2 id="cards-heading" className="text-2xl font-semibold">
            5. Card Component Variants
          </h2>
          <p className="mt-1 text-sm text-ink-charcoal-muted">
            Composable <code>Card</code>, <code>CardHeader</code>, <code>CardContent</code>, and{' '}
            <code>CardFooter</code> primitives covering every Mindmint surface.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <Card variant="certificate" padding="sm" insetFrame>
            <div className="text-center space-y-3 py-2">
              <div className="mx-auto inline-flex h-10 w-10 items-center justify-center rounded-full bg-antique-brass-gold/20 text-espresso-brown border border-antique-brass-gold/50">
                <Award className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-charcoal-muted">
                Certificate of Academic Completion
              </p>
              <h3 className="font-serif text-2xl font-semibold text-deep-library-green">
                UI/UX Design Fundamentals
              </h3>
              <p className="text-sm italic text-ink-charcoal-muted">
                Presented to{' '}
                <span className="font-semibold not-italic text-ink-charcoal">Aarav Sharma</span>{' '}
                for completing all 24 chapters with distinction.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                <Badge variant="outline" mono>
                  Issued: 28 Nov 2026
                </Badge>
                <Badge variant="brass" mono>
                  ID: MM-CERT-2026-8841
                </Badge>
              </div>
            </div>
          </Card>

          <Card variant="burgundy" padding="md">
            <CardHeader divided className="border-muted-burgundy/20">
              <div className="flex items-center justify-between gap-2">
                <Badge variant="burgundy" mono>
                  DUE 14 DEC
                </Badge>
                <span className="font-mono text-xs font-medium text-muted-burgundy">
                  Question 8 · Needs Review
                </span>
              </div>
              <CardTitle className="text-muted-burgundy">Chapter 4 Timed Examination</CardTitle>
              <CardDescription className="text-ink-charcoal-muted">
                Review Lesson 4.1 on HTTP status semantics for client vs. server validation
                failures before your next attempt.
              </CardDescription>
            </CardHeader>
            <CardFooter className="pt-2">
              <Button variant="danger" size="sm">
                Open Examination Desk
              </Button>
              <Button variant="danger-outline" size="sm">
                Review Chapter 4.1
              </Button>
            </CardFooter>
          </Card>
        </div>
      </section>
    </div>
  );
}

