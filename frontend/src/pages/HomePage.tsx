import { ArrowRight, Award, BookOpen, Compass, FileCheck2, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge, Button, Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui';

const FEATURED_VOLUMES = [
  {
    subject: 'Software Engineering',
    title: 'Full-Stack Web Development',
    meta: 'Prof. Arvind Rao · Intermediate · 24h',
    summary:
      'RESTful APIs, relational databases, and modern frontend architecture across 47 structured lessons.',
    rating: '4.9 ★ (1,240)',
    spineColor: 'bg-[#5B232D]',
  },
  {
    subject: 'Computer Science',
    title: 'Data Structures & Algorithms',
    meta: 'Dr. Kavita Nair · Intermediate · 20h',
    summary:
      'Asymptotic analysis, trees, graphs, and dynamic programming taught with worked proofs.',
    rating: '4.8 ★ (980)',
    spineColor: 'bg-deep-library-green',
  },
  {
    subject: 'Design Craft',
    title: 'UI/UX Design Fundamentals',
    meta: 'Elena Vance · Beginner · 14h',
    summary:
      'Typographic hierarchy, grid proportions, accessibility, and interactive prototyping.',
    rating: '4.9 ★ (1,510)',
    spineColor: 'bg-espresso-brown',
  },
  {
    subject: 'Artificial Intelligence',
    title: 'Intro to Machine Learning',
    meta: 'Dr. Vikram Sethi · Advanced · 28h',
    summary:
      'Supervised learning, gradient optimization, and model evaluation from first principles.',
    rating: '4.7 ★ (760)',
    spineColor: 'bg-[#8F6D30]',
  },
] as const;

const WORKFLOW_STEPS = [
  {
    icon: Compass,
    title: '1. Curate Your Shelf',
    body: 'Browse the academic catalogue and place volumes onto your personal digital bookshelf.',
  },
  {
    icon: BookOpen,
    title: '2. Read & Annotate',
    body: 'Study chapter by chapter with inline margin notes, downloadable syllabi, and progress bookmarks.',
  },
  {
    icon: Award,
    title: '3. Examine & Certify',
    body: 'Complete timed examinations, review detailed explanations, and earn verifiable parchment diplomas.',
  },
] as const;

/**
 * Mindmint landing view showcasing the full-bleed Deep Library Green hero band,
 * Featured Library Volumes, and workflow cards inside MainLayout.
 */
export function HomePage() {
  return (
    <div>
      {/* Hero Band */}
      <section className="bg-library-pattern border-b border-antique-brass-gold/25 py-14 sm:py-20 text-surface-container">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-6">
            <Badge
              variant="espresso"
              size="md"
              className="border-antique-brass-gold/40 text-antique-brass-gold-light"
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              The Digital Academic Library · Est. 2026
            </Badge>

            <h1 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-surface-container leading-[1.12]">
              A Better Way to Learn, One Chapter at a Time.
            </h1>

            <p className="max-w-xl text-base sm:text-lg leading-relaxed text-warm-parchment/85">
              Enter a calm, structured study hall built for deep focus. Discover curated academic
              volumes, read distraction-free chapters, test your mastery with timed examinations,
              and earn verifiable parchment certificates.
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <Link to="/courses">
                <Button
                  variant="primary"
                  size="lg"
                  leftIcon={<BookOpen className="h-4 w-4" />}
                  className="focus-visible:ring-offset-deep-library-green"
                >
                  Start Learning
                </Button>
              </Link>
              <Link to="/ui-kit">
                <Button
                  variant="espresso"
                  size="lg"
                  rightIcon={<ArrowRight className="h-4 w-4" />}
                  className="focus-visible:ring-offset-deep-library-green"
                >
                  Explore UI Kit
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-4 border-t border-antique-brass-gold/20 max-w-md">
              <div>
                <p className="font-serif text-2xl font-semibold text-surface-container tabular-nums">
                  14,280+
                </p>
                <p className="text-xs text-warm-parchment/75">Active Scholars</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-semibold text-surface-container tabular-nums">
                  94%
                </p>
                <p className="text-xs text-warm-parchment/75">Course Completion</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-semibold text-surface-container tabular-nums">
                  68
                </p>
                <p className="text-xs text-warm-parchment/75">Curated Volumes</p>
              </div>
            </div>
          </div>

          {/* Featured Reading Desk Panel */}
          <div className="lg:col-span-5">
            <Card variant="espresso" padding="md" className="border-antique-brass-gold/45">
              <div className="rounded-lg bg-deep-library-green-dark/90 border border-antique-brass-gold/25 p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <Badge variant="brass" mono>
                    VOL. IV · READING ROOM
                  </Badge>
                  <FileCheck2 className="h-4 w-4 text-antique-brass-gold-light" aria-hidden="true" />
                </div>
                <h2 className="font-serif text-2xl font-semibold text-surface-container">
                  Express &amp; RESTful Architecture
                </h2>
                <p className="text-sm leading-relaxed text-warm-parchment/80">
                  “In Express, every incoming HTTP request passes through an ordered chain of
                  middleware functions before reaching its final route handler.”
                </p>
                <div className="flex items-center justify-between pt-3 border-t border-antique-brass-gold/20 text-xs">
                  <span className="italic font-serif text-antique-brass-gold-light">
                    Currently Featured Volume
                  </span>
                  <Link
                    to="/courses"
                    className="inline-flex items-center gap-1 font-medium text-surface-container hover:text-antique-brass-gold-light"
                  >
                    Preview Catalogue <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Library Volumes */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-semibold">Featured Library Volumes</h2>
            <p className="mt-1 text-sm text-ink-charcoal-muted">
              Structured academic courses bound with chapters, reading materials, and proctored
              assessments.
            </p>
          </div>
          <Link
            to="/courses"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-deep-library-green hover:text-espresso-brown"
          >
            Browse Full Catalogue <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURED_VOLUMES.map((volume) => (
            <Card key={volume.title} variant="surface" padding="none" interactive className="overflow-hidden flex flex-col">
              <div className="bg-espresso-brown p-4 flex items-center justify-center">
                <div
                  className={`${volume.spineColor} w-24 h-32 rounded-md border border-antique-brass-gold/50 shadow-library-dark flex flex-col justify-between p-3 text-surface-container`}
                >
                  <span className="font-mono text-[10px] uppercase tracking-wider text-antique-brass-gold-light">
                    Mindmint
                  </span>
                  <span className="font-serif text-xs font-semibold leading-snug">
                    {volume.title}
                  </span>
                </div>
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-1.5">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-burgundy">
                    {volume.subject}
                  </p>
                  <h3 className="font-serif text-lg font-semibold text-deep-library-green leading-snug">
                    {volume.title}
                  </h3>
                  <p className="text-xs text-ink-charcoal-subtle">{volume.meta}</p>
                  <p className="pt-1 text-xs leading-relaxed text-ink-charcoal-muted">
                    {volume.summary}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-parchment-border/80 text-xs">
                  <span className="font-medium text-ink-charcoal">{volume.rating}</span>
                  <Link
                    to="/courses"
                    className="inline-flex items-center gap-1 font-semibold text-deep-library-green hover:text-antique-brass-gold-hover"
                  >
                    View Volume <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* How Mindmint Works */}
      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {WORKFLOW_STEPS.map(({ icon: Icon, title, body }) => (
            <Card key={title} variant="surface" padding="md">
              <CardHeader>
                <div className="mb-2 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-warm-parchment text-antique-brass-gold-hover border border-parchment-border">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <CardTitle>{title}</CardTitle>
                <CardDescription className="text-ink-charcoal-muted">{body}</CardDescription>
              </CardHeader>
              <CardContent />
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}

