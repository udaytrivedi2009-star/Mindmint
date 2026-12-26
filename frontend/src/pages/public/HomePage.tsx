import React from 'react';
import { Link } from 'react-router-dom';
import { Award, BookMarked, BookOpen, ChevronDown, Library } from 'lucide-react';
import { PublicLayout } from '../../layouts/PublicLayout';
import { useMindmint } from '../../context/MindmintContext';

export const HomePage: React.FC = () => {
  const { courses } = useMindmint();
  const featured = courses.slice(0, 4);

  return (
    <PublicLayout>
      {/* Hero Section */}
      <section className="bg-deep-library-green library-pattern text-on-deep-library-green py-section border-b-4 border-antique-brass-gold">
        <div className="max-w-7xl mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <div className="inline-flex items-center gap-gutter-sm self-start px-gutter-md py-gutter-xs rounded-sm bg-espresso-brown border border-antique-brass-gold/60 text-antique-brass-gold">
              <Library className="w-4 h-4" aria-hidden="true" />
              <span className="font-label text-label-md">
                The Digital Academic Library · Est. 2026
              </span>
            </div>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-warm-parchment text-balance">
              A Better Way to Learn, One Chapter at a Time.
            </h1>
            <p className="font-body text-body-lg text-warm-parchment/85 max-w-prose text-pretty">
              Enter a calm, structured study hall built for deep focus. Discover curated academic
              volumes, read distraction-free chapters, test your mastery with timed examinations,
              and earn verifiable parchment certificates.
            </p>
            <div className="flex flex-wrap items-center gap-gutter-md">
              <Link
                to="/create-account"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm min-h-[48px] rounded bg-antique-brass-gold text-on-antique-brass-gold border border-espresso-brown/40 shadow-sm hover:opacity-90 transition-opacity duration-state-change font-label text-label-lg"
              >
                <BookOpen className="w-4 h-4" aria-hidden="true" />
                <span>Start Learning</span>
              </Link>
              <Link
                to="/student/catalogue"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm min-h-[48px] rounded bg-espresso-brown text-on-espresso-brown border border-antique-brass-gold/60 hover:opacity-90 transition-opacity duration-state-change font-label text-label-lg"
              >
                <span>Explore Courses</span>
              </Link>
            </div>
            <div className="pt-gutter-md border-t border-antique-brass-gold/25 grid grid-cols-3 gap-gutter-md tabular-nums">
              <div>
                <p className="font-headline text-headline-md text-warm-parchment">14,280+</p>
                <p className="font-body text-body-sm text-warm-parchment/75">Active Scholars</p>
              </div>
              <div>
                <p className="font-headline text-headline-md text-warm-parchment">94%</p>
                <p className="font-body text-body-sm text-warm-parchment/75">Course Completion</p>
              </div>
              <div>
                <p className="font-headline text-headline-md text-warm-parchment">68</p>
                <p className="font-body text-body-sm text-warm-parchment/75">Curated Volumes</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-espresso-brown p-gutter-md rounded-lg border border-antique-brass-gold/70 shadow-lg">
              <img
                src="/assets/stitch-4fd834c24b.jpg"
                alt="Open leather-bound volume on an academic study desk"
                className="w-full aspect-video object-cover rounded border border-antique-brass-gold/30"
              />
              <div className="mt-gutter-md flex flex-wrap items-center justify-between gap-2 text-warm-parchment/90 px-gutter-xs">
                <span className="font-headline text-headline-sm italic">
                  Currently Featured Volume
                </span>
                <Link
                  to="/student/dashboard"
                  className="font-label text-label-md text-warm-parchment hover:text-antique-brass-gold hover:underline"
                >
                  Preview Student Portal →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Courses as Book-Inspired Cards */}
      <section className="py-section max-w-7xl mx-auto px-gutter-lg">
        <div className="flex flex-wrap items-end justify-between gap-gutter-md mb-gutter-xl border-b border-outline-variant pb-gutter-md">
          <div>
            <h2 className="font-headline text-headline-lg text-deep-library-green">
              Featured Library Volumes
            </h2>
            <p className="font-body text-body-md text-muted mt-gutter-xs">
              Structured academic courses bound with chapters, reading materials, and proctored
              assessments.
            </p>
          </div>
          <Link
            to="/student/catalogue"
            className="font-label text-label-lg text-deep-library-green hover:text-muted-burgundy transition-colors"
          >
            Browse Full Catalogue →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {featured.map((course, idx) => (
            <article
              key={course.id}
              className="bg-surface-container border border-outline-variant rounded-lg overflow-hidden shadow-sm flex flex-col justify-between hover:border-antique-brass-gold hover:-translate-y-0.5 hover:shadow-md transition-all duration-state-change"
            >
              <div>
                <div className="p-gutter-md bg-espresso-brown flex justify-center">
                  <img
                    src={course.coverImage || '/assets/stitch-8b8bd1fc61.jpg'}
                    alt={`${course.title} book cover`}
                    className="w-36 h-48 object-cover rounded-sm border border-antique-brass-gold/60 shadow-md"
                  />
                </div>
                <div className="p-gutter-lg flex flex-col gap-gutter-xs">
                  <span
                    className={`font-label text-label-sm uppercase tracking-wider ${
                      idx === 1
                        ? 'text-deep-library-green'
                        : idx === 2
                          ? 'text-espresso-brown'
                          : 'text-muted-burgundy'
                    }`}
                  >
                    {course.category}
                  </span>
                  <h3 className="font-headline text-headline-sm text-deep-library-green">
                    {course.title}
                  </h3>
                  <p className="font-body text-body-sm text-muted">
                    {course.instructor} · {course.difficulty} · {course.durationHours}h
                  </p>
                  <p className="font-body text-body-md text-ink-charcoal mt-gutter-xs line-clamp-3">
                    {course.description}
                  </p>
                </div>
              </div>
              <div className="px-gutter-lg pb-gutter-lg pt-gutter-sm border-t border-outline-variant flex items-center justify-between">
                <span className="font-label text-label-md text-muted tabular-nums">
                  {course.rating.toFixed(1)} ★ ({course.reviewCount.toLocaleString()})
                </span>
                <Link
                  to={`/student/courses/${course.id}`}
                  className="font-label text-label-lg text-deep-library-green hover:text-antique-brass-gold"
                >
                  View Volume →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* How Mindmint Works + Benefits + Testimonials + FAQ */}
      <section
        id="about"
        className="bg-surface-container-low border-y border-outline-variant py-section"
      >
        <div className="max-w-7xl mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-lg text-deep-library-green">
              How Mindmint Works
            </h2>
            <p className="font-body text-body-md text-muted">
              Every course is organized like a curated reference book—eliminating noisy feeds in
              favor of steady, measurable mastery.
            </p>
            <div className="mt-gutter-sm flex flex-col gap-gutter-md">
              <div className="bg-surface-container p-gutter-md rounded-lg border border-outline-variant flex gap-gutter-md items-start">
                <BookMarked className="w-6 h-6 text-antique-brass-gold shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-headline text-headline-sm text-deep-library-green">
                    1. Curate Your Shelf
                  </h3>
                  <p className="font-body text-body-md text-ink-charcoal">
                    Browse the academic catalogue and place volumes onto your personal digital
                    bookshelf.
                  </p>
                </div>
              </div>
              <div className="bg-surface-container p-gutter-md rounded-lg border border-outline-variant flex gap-gutter-md items-start">
                <BookOpen className="w-6 h-6 text-antique-brass-gold shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-headline text-headline-sm text-deep-library-green">
                    2. Read &amp; Annotate
                  </h3>
                  <p className="font-body text-body-md text-ink-charcoal">
                    Study chapter by chapter with inline margin notes, downloadable syllabi, and
                    progress bookmarks.
                  </p>
                </div>
              </div>
              <div className="bg-surface-container p-gutter-md rounded-lg border border-outline-variant flex gap-gutter-md items-start">
                <Award className="w-6 h-6 text-antique-brass-gold shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-headline text-headline-sm text-deep-library-green">
                    3. Examine &amp; Certify
                  </h3>
                  <p className="font-body text-body-md text-ink-charcoal">
                    Complete timed examinations, review detailed explanations, and earn verifiable
                    parchment diplomas.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-gutter-xl">
            <div>
              <h2 className="font-headline text-headline-lg text-deep-library-green mb-gutter-md">
                Voices from the Reading Room
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                <blockquote className="bg-surface-container p-gutter-lg rounded-lg border border-antique-brass-gold/50 shadow-sm flex flex-col justify-between gap-gutter-md">
                  <p className="font-body text-body-md text-ink-charcoal italic">
                    “Mindmint feels like stepping into a quiet university library. My study streak
                    doubled because there are no distracting popups.”
                  </p>
                  <footer className="border-t border-outline-variant pt-gutter-sm">
                    <p className="font-label text-label-lg text-deep-library-green">Aarav Sharma</p>
                    <p className="font-body text-body-sm text-muted">
                      Computer Science Undergraduate
                    </p>
                  </footer>
                </blockquote>
                <blockquote className="bg-surface-container p-gutter-lg rounded-lg border border-antique-brass-gold/50 shadow-sm flex flex-col justify-between gap-gutter-md">
                  <p className="font-body text-body-md text-ink-charcoal italic">
                    “The chapter-by-chapter examinations and instant explanations helped me master
                    Database Management Systems before finals.”
                  </p>
                  <footer className="border-t border-outline-variant pt-gutter-sm">
                    <p className="font-label text-label-lg text-deep-library-green">
                      Neha Deshmukh
                    </p>
                    <p className="font-body text-body-sm text-muted">Data Engineering Fellow</p>
                  </footer>
                </blockquote>
              </div>
            </div>

            <div>
              <h2 className="font-headline text-headline-md text-deep-library-green mb-gutter-md">
                Frequently Asked Questions
              </h2>
              <div className="divide-y divide-outline-variant bg-surface-container rounded-lg border border-outline-variant">
                <details className="p-gutter-md group" open>
                  <summary className="font-label text-label-lg text-deep-library-green cursor-pointer list-none flex items-center justify-between">
                    <span>How do Mindmint certificates work?</span>
                    <ChevronDown className="w-4 h-4 text-muted transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="font-body text-body-md text-ink-charcoal mt-gutter-sm">
                    Upon completing all required chapters and passing the final examination, Mindmint
                    issues a parchment certificate with a unique verification identifier.
                  </p>
                </details>
                <details className="p-gutter-md group">
                  <summary className="font-label text-label-lg text-deep-library-green cursor-pointer list-none flex items-center justify-between">
                    <span>Can I study at my own pace?</span>
                    <ChevronDown className="w-4 h-4 text-muted transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="font-body text-body-md text-ink-charcoal mt-gutter-sm">
                    Yes. Your personal shelf saves your exact lesson position, margin notes, and
                    bookmarks across sessions.
                  </p>
                </details>
                <details className="p-gutter-md group">
                  <summary className="font-label text-label-lg text-deep-library-green cursor-pointer list-none flex items-center justify-between">
                    <span>Is there a separate portal for instructors and administrators?</span>
                    <ChevronDown className="w-4 h-4 text-muted transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="font-body text-body-md text-ink-charcoal mt-gutter-sm">
                    Yes. Authorized administrators have a dedicated operational portal to manage
                    students, courses, lessons, exams, and certificates.
                  </p>
                </details>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
};
