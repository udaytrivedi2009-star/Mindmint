import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUp, Edit3, GripVertical, Upload } from 'lucide-react';
import { AdminLayout } from '../../layouts/AdminLayout';
import { Modal } from '../../components/ui/Modal';
import { useMindmint } from '../../context/MindmintContext';
import { LessonItem } from '../../types/mindmint';

export const LessonMaterialManagementPage: React.FC = () => {
  const {
    courses,
    addChapterToCourse,
    addLessonToChapter,
    moveLessonOrder,
    updateLessonDetails,
    notify,
  } = useMindmint();

  const [selectedCourseId, setSelectedCourseId] = useState('full-stack-web-dev');
  const selectedCourse = courses.find((c) => c.id === selectedCourseId) ?? courses[0];

  const allLessons = selectedCourse.chapters.flatMap((ch) => ch.lessons);
  const [selectedLessonId, setSelectedLessonId] = useState(
    allLessons[allLessons.length - 1]?.id ?? ''
  );

  const activeLesson =
    allLessons.find((l) => l.id === selectedLessonId) ?? allLessons[0] ?? null;

  const [title, setTitle] = useState('');
  const [lessonType, setLessonType] = useState<LessonItem['lessonType']>(
    'Video + Structured Reading'
  );
  const [videoUrl, setVideoUrl] = useState('');
  const [bodyText, setBodyText] = useState('');
  const [attachedFileName, setAttachedFileName] = useState('Ch4_Middleware_Notes.pdf (1.4 MB)');

  const [chapterModalOpen, setChapterModalOpen] = useState(false);
  const [newChapterTitle, setNewChapterTitle] = useState('');
  const [newChapterSummary, setNewChapterSummary] = useState('');

  useEffect(() => {
    const first = selectedCourse.chapters.flatMap((c) => c.lessons);
    const nextDefault =
      first.find((l) => l.id === selectedCourse.currentLessonId) ?? first[0] ?? null;
    setSelectedLessonId(nextDefault?.id ?? '');
  }, [selectedCourseId, selectedCourse]);

  useEffect(() => {
    if (activeLesson) {
      setTitle(activeLesson.title);
      setLessonType(activeLesson.lessonType);
      setVideoUrl(activeLesson.videoUrl ?? 'https://cdn.mindmint.edu/lectures/fs-4-3.mp4');
      setBodyText(activeLesson.content.join('\n\n'));
      if (activeLesson.materials[0]) {
        setAttachedFileName(`${activeLesson.materials[0].name} (${activeLesson.materials[0].size})`);
      }
    }
  }, [activeLesson?.id]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const kb = Math.max(1, Math.round(file.size / 1024));
    const formatted = kb > 1024 ? `${(kb / 1024).toFixed(1)} MB` : `${kb} KB`;
    setAttachedFileName(`${file.name} (${formatted})`);
    notify(`Selected local study file: ${file.name} (frontend preview only)`, 'info');
  };

  const handleSaveLesson = () => {
    if (!activeLesson) return;
    updateLessonDetails(selectedCourse.id, activeLesson.id, {
      title: title.trim() || activeLesson.title,
      lessonType,
      videoUrl,
      content: bodyText
        .split(/\n{2,}/)
        .map((p) => p.trim())
        .filter(Boolean),
    });
  };

  return (
    <AdminLayout
      title="Lesson & Material Studio"
      headerRight={
        <select
          aria-label="Select course"
          value={selectedCourse.id}
          onChange={(e) => setSelectedCourseId(e.target.value)}
          className="min-h-[40px] px-gutter-md rounded bg-surface-container-high border border-outline-variant font-body text-body-md max-w-[240px]"
        >
          {courses.map((c) => (
            <option key={c.id} value={c.id}>
              {c.title}
            </option>
          ))}
        </select>
      }
    >
      <div className="p-gutter-lg lg:p-gutter-xl max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
        {/* Chapter Tree */}
        <section className="lg:col-span-5 bg-surface-container border border-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md h-fit">
          <div className="flex items-center justify-between border-b border-outline-variant pb-gutter-sm">
            <h2 className="font-headline text-headline-sm text-deep-library-green">
              Chapter Structure
            </h2>
            <button
              type="button"
              onClick={() => setChapterModalOpen(true)}
              className="px-gutter-sm py-1 rounded bg-deep-library-green text-on-deep-library-green font-label text-label-sm hover:bg-surface-dark"
            >
              + Add Chapter
            </button>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            {selectedCourse.chapters.map((chapter) => (
              <details
                key={chapter.id}
                open
                className="border border-outline-variant rounded p-gutter-sm bg-surface-container-high"
              >
                <summary className="font-label text-label-lg text-deep-library-green cursor-pointer">
                  {chapter.title}
                </summary>
                <ul className="mt-2 flex flex-col gap-1 font-body text-body-sm">
                  {chapter.lessons.map((lesson, idx) => {
                    const isSelected = lesson.id === activeLesson?.id;
                    return (
                      <li key={lesson.id} className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => setSelectedLessonId(lesson.id)}
                          className={`flex-1 min-w-0 flex items-center justify-between p-1.5 rounded text-left transition-colors ${
                            isSelected
                              ? 'bg-deep-library-green text-on-deep-library-green'
                              : 'hover:bg-surface-container-low text-ink-charcoal'
                          }`}
                        >
                          <span className="truncate">
                            {lesson.number} {lesson.title}
                          </span>
                          {isSelected ? (
                            <Edit3 className="w-4 h-4 shrink-0 ml-2" />
                          ) : (
                            <GripVertical className="w-4 h-4 text-muted shrink-0 ml-2" />
                          )}
                        </button>
                        <button
                          type="button"
                          disabled={idx === 0}
                          onClick={() =>
                            moveLessonOrder(selectedCourse.id, chapter.id, lesson.id, 'up')
                          }
                          aria-label={`Move ${lesson.title} up`}
                          className="p-1 rounded border border-outline-variant text-deep-library-green hover:bg-surface-container-low disabled:opacity-30"
                        >
                          <ArrowUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          disabled={idx === chapter.lessons.length - 1}
                          onClick={() =>
                            moveLessonOrder(selectedCourse.id, chapter.id, lesson.id, 'down')
                          }
                          aria-label={`Move ${lesson.title} down`}
                          className="p-1 rounded border border-outline-variant text-deep-library-green hover:bg-surface-container-low disabled:opacity-30"
                        >
                          <ArrowDown className="w-3.5 h-3.5" />
                        </button>
                      </li>
                    );
                  })}
                </ul>
                <button
                  type="button"
                  onClick={() =>
                    addLessonToChapter(selectedCourse.id, chapter.id, {
                      chapterId: chapter.id,
                      chapterTitle: chapter.title,
                      number: `${chapter.lessons.length + 1}`,
                      title: 'New Study Lesson',
                      duration: '12 min read',
                      lessonType: 'Structured Text',
                      summary: 'Draft lesson summary.',
                      content: ['Add your reading room material here.'],
                      materials: [],
                    })
                  }
                  className="mt-2 font-label text-label-sm text-deep-library-green hover:underline"
                >
                  + Add Lesson to Chapter
                </button>
              </details>
            ))}
          </div>
        </section>

        {/* Lesson Editor */}
        <section className="lg:col-span-7 bg-surface-container border border-antique-brass-gold rounded-lg p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-md text-deep-library-green border-b border-outline-variant pb-gutter-sm">
            {activeLesson ? `Edit Lesson ${activeLesson.number}` : 'Select a Lesson'}
          </h2>

          {activeLesson ? (
            <>
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-deep-library-green">
                  Lesson Title
                </span>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="min-h-[44px] px-gutter-md rounded bg-surface-container-high border border-outline-variant"
                />
              </label>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-deep-library-green">
                    Lesson Type
                  </span>
                  <select
                    value={lessonType}
                    onChange={(e) => setLessonType(e.target.value as LessonItem['lessonType'])}
                    className="min-h-[44px] px-gutter-md rounded bg-surface-container-high border border-outline-variant"
                  >
                    <option value="Video + Structured Reading">Video + Structured Reading</option>
                    <option value="Structured Text">Structured Text</option>
                    <option value="Downloadable Material">Downloadable Material</option>
                  </select>
                </label>
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-deep-library-green">
                    Video URL
                  </span>
                  <input
                    type="url"
                    value={videoUrl}
                    onChange={(e) => setVideoUrl(e.target.value)}
                    className="min-h-[44px] px-gutter-md rounded bg-surface-container-high border border-outline-variant"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-deep-library-green">
                  Lesson Body
                </span>
                <textarea
                  rows={5}
                  value={bodyText}
                  onChange={(e) => setBodyText(e.target.value)}
                  className="p-gutter-md rounded bg-surface-container-high border border-outline-variant"
                />
              </label>

              <label className="p-gutter-md rounded border border-dashed border-antique-brass-gold bg-surface-container-low text-center cursor-pointer hover:bg-surface-container transition-colors flex flex-col items-center gap-1">
                <Upload className="w-5 h-5 text-deep-library-green" />
                <span className="font-label text-label-md text-deep-library-green">
                  Downloadable Materials: {attachedFileName}
                </span>
                <span className="font-body text-body-sm text-muted">
                  Click to select a local PDF or ZIP study attachment (demo preview only)
                </span>
                <input type="file" onChange={handleFileChange} className="sr-only" />
              </label>

              <div className="flex flex-wrap justify-end gap-gutter-sm pt-gutter-sm">
                <Link
                  to={`/student/lessons/${activeLesson.id}`}
                  className="px-gutter-md py-gutter-sm min-h-[44px] inline-flex items-center rounded border border-outline-variant text-deep-library-green font-label text-label-lg hover:bg-surface-container-low"
                >
                  Preview Lesson
                </Link>
                <button
                  type="button"
                  onClick={handleSaveLesson}
                  className="px-gutter-lg py-gutter-sm min-h-[44px] rounded bg-antique-brass-gold text-on-antique-brass-gold font-label text-label-lg hover:opacity-90"
                >
                  Publish Changes
                </button>
              </div>
            </>
          ) : (
            <p className="font-body text-body-md text-muted">
              This volume has no chapters yet. Add a chapter on the left to begin authoring lessons.
            </p>
          )}
        </section>
      </div>

      <Modal
        open={chapterModalOpen}
        onClose={() => setChapterModalOpen(false)}
        title="Add New Chapter"
        maxWidthClass="max-w-md"
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!newChapterTitle.trim()) return;
            addChapterToCourse(
              selectedCourse.id,
              newChapterTitle.trim(),
              newChapterSummary.trim() || 'Structured academic module.'
            );
            setNewChapterTitle('');
            setNewChapterSummary('');
            setChapterModalOpen(false);
          }}
          className="flex flex-col gap-gutter-md"
        >
          <label className="flex flex-col gap-1">
            <span className="font-label text-label-md text-deep-library-green">Chapter Title</span>
            <input
              type="text"
              required
              value={newChapterTitle}
              onChange={(e) => setNewChapterTitle(e.target.value)}
              placeholder="Chapter 6: Automated Testing"
              className="min-h-[44px] px-gutter-md rounded bg-surface-container-high border border-outline-variant"
            />
          </label>
          <label className="flex flex-col gap-1">
            <span className="font-label text-label-md text-deep-library-green">Summary</span>
            <textarea
              rows={3}
              value={newChapterSummary}
              onChange={(e) => setNewChapterSummary(e.target.value)}
              className="p-gutter-md rounded bg-surface-container-high border border-outline-variant"
            />
          </label>
          <div className="flex justify-end gap-gutter-sm">
            <button
              type="button"
              onClick={() => setChapterModalOpen(false)}
              className="px-gutter-md py-gutter-xs min-h-[40px] rounded border border-outline-variant font-label text-label-md"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-gutter-lg py-gutter-xs min-h-[40px] rounded bg-antique-brass-gold text-on-antique-brass-gold font-label text-label-lg"
            >
              Add Chapter
            </button>
          </div>
        </form>
      </Modal>
    </AdminLayout>
  );
};
