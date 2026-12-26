import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  Pause,
  Play,
} from 'lucide-react';
import { useMindmint } from '../../context/MindmintContext';
import { LessonItem } from '../../types/mindmint';

export const LessonReadingRoomPage: React.FC = () => {
  const { lessonId } = useParams();
  const navigate = useNavigate();
  const {
    courses,
    lessonNotes,
    bookmarkedLessons,
    studentProfile,
    toggleLessonComplete,
    toggleLessonBookmark,
    saveLessonNote,
    notify,
  } = useMindmint();

  const { course, allLessons, activeLesson } = useMemo(() => {
    for (const c of courses) {
      const flat: LessonItem[] = c.chapters.flatMap((ch) => ch.lessons);
      const found = flat.find((l) => l.id === lessonId);
      if (found) {
        return { course: c, allLessons: flat, activeLesson: found };
      }
    }
    const fallbackCourse =
      courses.find((c) => c.id === 'full-stack-web-dev') ?? courses[0];
    const flat = fallbackCourse.chapters.flatMap((ch) => ch.lessons);
    const found =
      flat.find((l) => l.id === fallbackCourse.currentLessonId) ?? flat[flat.length - 1];
    return { course: fallbackCourse, allLessons: flat, activeLesson: found };
  }, [courses, lessonId]);

  const [noteDraft, setNoteDraft] = useState(
    lessonNotes[activeLesson?.id ?? 'lesson-4-3'] ??
      'Always place the 4-argument error handler after all route definitions.'
  );
  const [noteSavedFlag, setNoteSavedFlag] = useState(false);
  const [playingLecture, setPlayingLecture] = useState(false);
  const [largeText, setLargeText] = useState(false);

  useEffect(() => {
    if (activeLesson) {
      setNoteDraft(lessonNotes[activeLesson.id] ?? '');
      setNoteSavedFlag(false);
      setPlayingLecture(false);
    }
    // Only reset editor state when switching to a different lesson
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeLesson?.id]);

  if (!activeLesson) {
    return null;
  }

  const currentIdx = allLessons.findIndex((l) => l.id === activeLesson.id);
  const prevLesson = currentIdx > 0 ? allLessons[currentIdx - 1] : null;
  const nextLesson = currentIdx >= 0 && currentIdx < allLessons.length - 1 ? allLessons[currentIdx + 1] : null;
  const isBookmarked = Boolean(bookmarkedLessons[activeLesson.id]);

  return (
    <div
      className={`min-h-screen flex flex-col font-body ${
        studentProfile.highContrastReading
          ? 'bg-warm-parchment text-ink-charcoal'
          : 'bg-surface-container-low text-ink-charcoal'
      }`}
    >
      <a href="#main-content" className="skip-link">
        Skip to lesson content
      </a>
      {/* Focused Reading Room Header */}
      <header className="bg-deep-library-green text-on-deep-library-green border-b border-antique-brass-gold/50 min-h-[68px] py-2 px-gutter-md lg:px-gutter-lg flex items-center justify-between gap-gutter-sm md:gap-gutter-md sticky top-0 z-20">
        <div className="flex items-center gap-gutter-md min-w-0">
          <Link
            to={`/student/courses/${course.id}`}
            className="inline-flex items-center gap-1 font-label text-label-md text-warm-parchment hover:underline shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Course Overview</span>
          </Link>
          <span className="text-warm-parchment/40 hidden sm:inline">|</span>
          <span className="font-headline text-title-md text-warm-parchment hidden sm:inline truncate">
            {course.title} · {activeLesson.chapterTitle.split(':')[0]}
          </span>
        </div>

        <div className="flex items-center gap-gutter-sm md:gap-gutter-md shrink-0">
          <div className="hidden md:flex items-center gap-2 tabular-nums">
            <span className="font-label text-label-sm text-warm-parchment/80">
              {course.progress}% Complete
            </span>
            <div className="w-28 h-2 bg-warm-parchment/20 rounded-full overflow-hidden">
              <div
                className="h-full bg-antique-brass-gold"
                style={{ width: `${course.progress}%` }}
              />
            </div>
          </div>
          <button
            type="button"
            onClick={() => setLargeText((v) => !v)}
            aria-pressed={largeText}
            className={`px-gutter-sm py-1.5 rounded border font-label text-label-sm transition-colors ${
              largeText
                ? 'bg-antique-brass-gold text-on-antique-brass-gold border-antique-brass-gold'
                : 'border-antique-brass-gold/60 text-warm-parchment hover:bg-surface-dark'
            }`}
          >
            {largeText ? 'Text: Large' : 'Text: Standard'}
          </button>
          <button
            type="button"
            onClick={() => toggleLessonBookmark(activeLesson.id)}
            aria-pressed={isBookmarked}
            className={`inline-flex items-center gap-1.5 px-gutter-sm py-1.5 rounded border font-label text-label-md transition-colors ${
              isBookmarked
                ? 'bg-antique-brass-gold text-on-antique-brass-gold border-antique-brass-gold'
                : 'border-antique-brass-gold/60 text-antique-brass-gold hover:bg-surface-dark'
            }`}
          >
            <Bookmark className="w-4 h-4" fill={isBookmarked ? 'currentColor' : 'none'} />
            <span className="hidden sm:inline">{isBookmarked ? 'Bookmarked' : 'Bookmark'}</span>
          </button>
        </div>
      </header>

      {/* Main Reading Layout */}
      <div className="flex-1 max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg p-gutter-md lg:p-gutter-lg">
        {/* Chapter Navigation Sidebar */}
        <aside className="order-2 lg:order-1 lg:col-span-3 bg-surface-container border border-outline-variant rounded-lg p-gutter-md h-fit">
          <h2 className="font-headline text-headline-sm text-deep-library-green pb-gutter-sm border-b border-outline-variant mb-gutter-sm">
            Table of Contents
          </h2>
          <div className="flex flex-col gap-gutter-sm">
            {course.chapters.map((ch) => (
              <details key={ch.id} open={ch.id === activeLesson.chapterId || ch.status === 'In Progress'}>
                <summary className="font-label text-label-md text-deep-library-green cursor-pointer">
                  {ch.title}
                </summary>
                <ul className="mt-2 flex flex-col gap-1 pl-2 font-body text-body-sm">
                  {ch.lessons.map((lesson) => {
                    const isCurrent = lesson.id === activeLesson.id;
                    return (
                      <li key={lesson.id}>
                        <Link
                          to={`/student/lessons/${lesson.id}`}
                          className={`block px-2 py-1.5 rounded transition-colors ${
                            isCurrent
                              ? 'bg-deep-library-green text-on-deep-library-green font-semibold'
                              : 'text-muted hover:bg-surface-container-low hover:text-deep-library-green'
                          }`}
                        >
                          {lesson.number} {lesson.title} {lesson.completed ? '✓' : ''}
                        </Link>
                      </li>
                    );
                  })}
                  {ch.status === 'In Progress' && (
                    <li className="px-2 py-1">
                      <Link
                        to="/student/quiz"
                        className="text-muted-burgundy hover:underline font-medium"
                      >
                        Chapter Quiz →
                      </Link>
                    </li>
                  )}
                </ul>
              </details>
            ))}
          </div>
        </aside>

        {/* Reading Content Column */}
        <main
          id="main-content"
          className="order-1 lg:order-2 lg:col-span-6 bg-surface-container border border-antique-brass-gold/50 rounded-lg p-gutter-lg md:p-gutter-xl shadow-sm flex flex-col gap-gutter-lg"
        >
          <div className="border-b border-outline-variant pb-gutter-md">
            <span className="font-label text-label-sm text-muted-burgundy uppercase tracking-wider">
              Lesson {activeLesson.number} · Estimated {activeLesson.duration}
            </span>
            <h1 className="font-headline text-headline-lg text-deep-library-green mt-1">
              {activeLesson.title}
            </h1>
          </div>

          {/* Structured Video / Lecture Frame */}
          <div className="bg-espresso-brown text-on-espresso-brown rounded-lg border border-antique-brass-gold/60 aspect-video flex flex-col items-center justify-center p-gutter-lg text-center gap-gutter-sm">
            <button
              type="button"
              onClick={() => setPlayingLecture((v) => !v)}
              aria-label={playingLecture ? 'Pause lecture video' : 'Play lecture video'}
              className="w-16 h-16 rounded-full bg-antique-brass-gold text-on-antique-brass-gold flex items-center justify-center shadow-md hover:opacity-90 transition-opacity"
            >
              {playingLecture ? (
                <Pause className="w-7 h-7" />
              ) : (
                <Play className="w-7 h-7 ml-0.5" />
              )}
            </button>
            <p className="font-headline text-headline-sm text-warm-parchment">
              {playingLecture ? 'Playing Lecture Recording · 04:18 / 14:20' : 'Lecture Recording · 14:20'}
            </p>
            <p className="font-body text-body-sm text-warm-parchment/75 max-w-md">
              {activeLesson.summary}
            </p>
            {playingLecture && (
              <div className="w-full max-w-sm mt-2">
                <div className="w-full h-1.5 bg-warm-parchment/25 rounded-full overflow-hidden">
                  <div className="h-full bg-antique-brass-gold w-[32%]" />
                </div>
              </div>
            )}
          </div>

          {/* Reading Body */}
          <article className="flex flex-col gap-gutter-md max-w-prose">
            <h2 className="font-headline text-headline-md text-deep-library-green">
              1. Core Concepts &amp; Architecture
            </h2>
            {activeLesson.content.map((paragraph, idx) => (
              <p
                key={idx}
                className={`font-body ${
                  largeText ? 'text-[18px] leading-[30px]' : 'text-body-lg'
                } text-ink-charcoal text-pretty`}
              >
                {paragraph}
              </p>
            ))}
            {activeLesson.codeSnippet && (
              <pre className="bg-ink-charcoal text-warm-parchment font-mono text-mono-sm p-gutter-md rounded-lg overflow-x-auto border border-antique-brass-gold/40">
                <code>{activeLesson.codeSnippet}</code>
              </pre>
            )}
          </article>

          {/* Lesson Footer Controls */}
          <div className="pt-gutter-lg border-t border-outline-variant flex flex-wrap items-center justify-between gap-gutter-md">
            <button
              type="button"
              disabled={!prevLesson}
              onClick={() => prevLesson && navigate(`/student/lessons/${prevLesson.id}`)}
              className="inline-flex items-center gap-1 px-gutter-md py-gutter-sm min-h-[44px] rounded border border-outline-variant text-deep-library-green font-label text-label-lg hover:bg-surface-container-low disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous Lesson</span>
            </button>

            <button
              type="button"
              onClick={() => toggleLessonComplete(course.id, activeLesson.id)}
              className={`inline-flex items-center gap-2 px-gutter-lg py-gutter-sm min-h-[44px] rounded font-label text-label-lg transition-opacity ${
                activeLesson.completed
                  ? 'bg-deep-library-green text-on-deep-library-green border border-antique-brass-gold'
                  : 'bg-antique-brass-gold text-on-antique-brass-gold hover:opacity-90'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{activeLesson.completed ? 'Completed ✓' : 'Mark as Complete'}</span>
            </button>

            {nextLesson ? (
              <Link
                to={`/student/lessons/${nextLesson.id}`}
                className="inline-flex items-center gap-1 px-gutter-md py-gutter-sm min-h-[44px] rounded bg-deep-library-green text-on-deep-library-green font-label text-label-lg hover:bg-surface-dark"
              >
                <span>Next Lesson</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            ) : (
              <Link
                to="/student/quiz"
                className="inline-flex items-center gap-1 px-gutter-md py-gutter-sm min-h-[44px] rounded bg-deep-library-green text-on-deep-library-green font-label text-label-lg hover:bg-surface-dark"
              >
                <span>Next: Chapter 4 Quiz</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            )}
          </div>
        </main>

        {/* Margin Notes & Materials */}
        <aside className="order-3 lg:col-span-3 flex flex-col gap-gutter-lg">
          <section className="bg-surface-container border border-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-headline-sm text-deep-library-green">Margin Notes</h2>
            <textarea
              rows={5}
              aria-label="Margin notes"
              value={noteDraft}
              onChange={(e) => {
                setNoteDraft(e.target.value);
                setNoteSavedFlag(false);
              }}
              placeholder={`Write your study notes for Lesson ${activeLesson.number}...`}
              className="w-full rounded bg-surface-container-high border border-outline-variant p-gutter-sm font-body text-body-sm text-ink-charcoal focus:border-deep-library-green"
            />
            <button
              type="button"
              onClick={() => {
                saveLessonNote(activeLesson.id, noteDraft);
                setNoteSavedFlag(true);
              }}
              className="self-end px-gutter-md py-1.5 rounded bg-deep-library-green text-on-deep-library-green font-label text-label-md hover:bg-surface-dark"
            >
              Save Note
            </button>
            {noteSavedFlag && (
              <p role="status" className="font-body text-body-sm text-deep-library-green">
                Note saved to your shelf ✓
              </p>
            )}
          </section>

          <section className="bg-surface-container border border-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-headline-sm text-deep-library-green">
              Study Materials
            </h2>
            {(activeLesson.materials.length > 0
              ? activeLesson.materials
              : [
                  {
                    id: 'fallback-mat',
                    name: `Lesson_${activeLesson.number}_Summary.pdf`,
                    size: '1.1 MB',
                    type: 'pdf' as const,
                  },
                ]
            ).map((mat) => (
              <button
                key={mat.id}
                type="button"
                onClick={() => notify(`Prepared ${mat.name} (${mat.size}) for download.`, 'info')}
                className="flex items-center justify-between p-2 rounded border border-outline-variant hover:border-antique-brass-gold font-body text-body-sm text-left bg-surface-container-high"
              >
                <span className="truncate">{mat.name}</span>
                <Download className="w-4 h-4 text-deep-library-green shrink-0 ml-2" />
              </button>
            ))}
          </section>
        </aside>
      </div>
    </div>
  );
};
