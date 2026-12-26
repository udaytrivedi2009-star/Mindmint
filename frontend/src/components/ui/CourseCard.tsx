import React from 'react';
import { Link } from 'react-router-dom';
import { Course } from '../../types/mindmint';

interface CourseCardProps {
  course: Course;
  onEnroll?: (courseId: string) => void;
}

export const CourseCard: React.FC<CourseCardProps> = ({ course, onEnroll }) => {
  const isEnrolled = course.enrollmentStatus === 'enrolled';
  const isCompleted = course.enrollmentStatus === 'completed';

  return (
    <article className="bg-surface-container border border-outline-variant rounded-lg overflow-hidden shadow-sm flex flex-col justify-between hover:border-antique-brass-gold hover:-translate-y-0.5 hover:shadow-md transition-all duration-state-change">
      <div>
        <div className="bg-espresso-brown p-gutter-md flex items-center gap-gutter-md">
          {course.coverImage ? (
            <img
              src={course.coverImage}
              alt={course.title}
              className="w-20 h-28 object-cover rounded-sm border border-antique-brass-gold/70 shrink-0"
            />
          ) : (
            <div
              className={`w-20 h-28 rounded-sm border border-antique-brass-gold/70 shrink-0 flex items-center justify-center p-2 text-center ${
                course.spineVariant === 'burgundy'
                  ? 'bg-muted-burgundy text-warm-parchment'
                  : 'bg-deep-library-green text-antique-brass-gold'
              }`}
            >
              <span className="font-headline text-label-sm">{course.shortSpineTitle}</span>
            </div>
          )}
          <div className="text-warm-parchment min-w-0">
            {isEnrolled && (
              <span className="inline-block px-2 py-0.5 rounded-sm bg-antique-brass-gold text-on-antique-brass-gold font-label text-label-sm mb-1 tabular-nums">
                Enrolled · {course.progress}%
              </span>
            )}
            {isCompleted && (
              <span className="inline-block px-2 py-0.5 rounded-sm bg-deep-library-green text-on-deep-library-green border border-antique-brass-gold font-label text-label-sm mb-1">
                Completed
              </span>
            )}
            {!isEnrolled && !isCompleted && (
              <span className="inline-block px-2 py-0.5 rounded-sm bg-surface-container text-deep-library-green font-label text-label-sm mb-1">
                {course.enrollmentStatus === 'saved' ? 'Saved' : 'Available'}
              </span>
            )}
            <h2 className="font-headline text-headline-sm text-warm-parchment leading-snug">
              {course.title}
            </h2>
            <p className="font-body text-body-sm text-warm-parchment/80 truncate">
              {course.instructor}
            </p>
          </div>
        </div>
        {isEnrolled && (
          <div
            className="w-full h-1.5 bg-espresso-brown/20"
            role="progressbar"
            aria-valuenow={course.progress}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`${course.title} progress`}
          >
            <div
              className="h-full bg-antique-brass-gold transition-all"
              style={{ width: `${course.progress}%` }}
            />
          </div>
        )}

        <div className="p-gutter-lg flex flex-col gap-gutter-sm">
          <div className="flex flex-wrap gap-gutter-xs">
            <span className="px-2 py-0.5 rounded-sm bg-surface-container-low border border-outline-variant font-label text-label-sm text-deep-library-green">
              {course.category}
            </span>
            <span
              className={`px-2 py-0.5 rounded-sm bg-surface-container-low border border-outline-variant font-label text-label-sm ${
                course.difficulty === 'Advanced' ? 'text-muted-burgundy' : 'text-ink-charcoal'
              }`}
            >
              {course.difficulty}
            </span>
            <span className="px-2 py-0.5 rounded-sm bg-surface-container-low border border-outline-variant font-label text-label-sm text-muted tabular-nums">
              {course.durationHours}h · {course.totalLessons} lessons
            </span>
          </div>
          <p className="font-body text-body-md text-ink-charcoal line-clamp-3">
            {course.description}
          </p>
        </div>
      </div>

      <div className="px-gutter-lg pb-gutter-lg pt-gutter-sm border-t border-outline-variant flex items-center justify-between gap-gutter-sm">
        <span className="font-label text-label-md text-muted tabular-nums">
          {course.rating.toFixed(1)} ★ ({course.reviewCount.toLocaleString()})
        </span>
        {isEnrolled ? (
          <Link
            to={`/student/courses/${course.id}`}
            className="inline-flex items-center px-gutter-md py-gutter-xs min-h-[40px] rounded bg-antique-brass-gold text-on-antique-brass-gold font-label text-label-lg hover:opacity-90 transition-opacity"
          >
            Continue Learning
          </Link>
        ) : isCompleted ? (
          <Link
            to={`/student/courses/${course.id}`}
            className="inline-flex items-center px-gutter-md py-gutter-xs min-h-[40px] rounded bg-deep-library-green text-on-deep-library-green font-label text-label-lg hover:bg-surface-dark transition-colors"
          >
            View Course
          </Link>
        ) : onEnroll ? (
          <button
            type="button"
            onClick={() => onEnroll(course.id)}
            className="inline-flex items-center px-gutter-md py-gutter-xs min-h-[40px] rounded bg-deep-library-green text-on-deep-library-green font-label text-label-lg hover:bg-surface-dark transition-colors"
          >
            Enroll Volume
          </button>
        ) : (
          <Link
            to={`/student/courses/${course.id}`}
            className="inline-flex items-center px-gutter-md py-gutter-xs min-h-[40px] rounded bg-deep-library-green text-on-deep-library-green font-label text-label-lg hover:bg-surface-dark transition-colors"
          >
            View Volume
          </Link>
        )}
      </div>
    </article>
  );
};
