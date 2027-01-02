import { useState } from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { z } from 'zod';
import { Button, Card, CardHeader, CardTitle, Input, Select, Textarea } from '../../../components/ui';
import type { FieldErrors } from '../../../types/auth';
import type {
  Course,
  CourseDifficulty,
  CourseStatus,
  CreateCoursePayload,
} from '../../../types/course';
import { validateWithSchema } from '../../auth/schemas/authSchemas';

const courseSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, 'Course title must be at least 3 characters.')
    .max(120, 'Course title must be 120 characters or fewer.'),
  category: z.string().trim().min(1, 'Please select a category.'),
  difficulty: z.enum(['Beginner', 'Intermediate', 'Advanced']),
  prerequisites: z.string().trim().optional(),
  description: z
    .string()
    .trim()
    .min(12, 'Please provide a brief description of learning outcomes (at least 12 characters).'),
});

type CourseField = 'title' | 'category' | 'difficulty' | 'prerequisites' | 'description';

const CATEGORIES = [
  'Software Engineering',
  'Computer Science',
  'Design Craft',
  'Artificial Intelligence',
  'Cybersecurity',
] as const;

export interface CourseFormCardProps {
  editingCourse?: Course | null;
  onCancelEdit?: () => void;
  onSubmitCourse: (payload: CreateCoursePayload, editingId?: string) => Promise<void>;
}

/**
 * Mindmint "Create or Edit Volume" form card with Save Draft / Publish Volume actions
 * and field-level Zod validation.
 */
export function CourseFormCard({
  editingCourse = null,
  onCancelEdit,
  onSubmitCourse,
}: CourseFormCardProps) {
  const [title, setTitle] = useState(editingCourse?.title ?? '');
  const [category, setCategory] = useState<string>(editingCourse?.category ?? 'Software Engineering');
  const [difficulty, setDifficulty] = useState<CourseDifficulty>(
    editingCourse?.difficulty ?? 'Beginner',
  );
  const [prerequisites, setPrerequisites] = useState(editingCourse?.prerequisites ?? '');
  const [description, setDescription] = useState(editingCourse?.description ?? '');
  const [fieldErrors, setFieldErrors] = useState<FieldErrors<CourseField>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [submittingStatus, setSubmittingStatus] = useState<CourseStatus | null>(null);

  const handleAction = async (targetStatus: CourseStatus) => {
    setSubmitError(null);
    setSuccessMessage(null);

    const validation = validateWithSchema(courseSchema, {
      title,
      category,
      difficulty,
      prerequisites,
      description,
    });

    if (!validation.success) {
      setFieldErrors(validation.errors as FieldErrors<CourseField>);
      return;
    }

    setFieldErrors({});
    setSubmittingStatus(targetStatus);
    try {
      await onSubmitCourse(
        {
          title: validation.data.title,
          category: validation.data.category,
          difficulty: validation.data.difficulty,
          prerequisites: validation.data.prerequisites || undefined,
          description: validation.data.description,
          status: targetStatus,
        },
        editingCourse?.id,
      );

      if (!editingCourse) {
        setTitle('');
        setPrerequisites('');
        setDescription('');
      }

      setSuccessMessage(
        editingCourse
          ? `"${validation.data.title}" updated (${targetStatus}).`
          : `"${validation.data.title}" saved as ${targetStatus}.`,
      );
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Unable to save course volume.');
    } finally {
      setSubmittingStatus(null);
    }
  };

  return (
    <Card variant="surface" padding="lg">
      <CardHeader divided>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <CardTitle className="text-2xl text-deep-library-green">
            {editingCourse ? `Edit Volume: ${editingCourse.title}` : 'Create or Edit Volume'}
          </CardTitle>
          {editingCourse && onCancelEdit ? (
            <Button variant="ghost" size="sm" onClick={onCancelEdit}>
              Cancel Editing
            </Button>
          ) : null}
        </div>
      </CardHeader>

      <div className="space-y-4">
        {submitError ? (
          <div
            role="alert"
            className="flex items-center gap-2 rounded-lg border border-muted-burgundy/40 bg-[#FBF3F4] px-3.5 py-2.5 text-xs font-medium text-muted-burgundy"
          >
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{submitError}</span>
          </div>
        ) : null}

        {successMessage ? (
          <div
            role="status"
            aria-live="polite"
            className="flex items-center gap-2 rounded-lg border border-deep-library-green/35 bg-warm-parchment/80 px-3.5 py-2.5 text-xs font-medium text-deep-library-green"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{successMessage}</span>
          </div>
        ) : null}

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Input
            label="Course Title"
            placeholder="e.g., Distributed Systems Architecture"
            required
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (fieldErrors.title) setFieldErrors((prev) => ({ ...prev, title: undefined }));
            }}
            error={fieldErrors.title}
            disabled={submittingStatus !== null}
          />

          <Select
            label="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            error={fieldErrors.category}
            disabled={submittingStatus !== null}
          >
            {CATEGORIES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </Select>

          <Select
            label="Difficulty"
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value as CourseDifficulty)}
            error={fieldErrors.difficulty}
            disabled={submittingStatus !== null}
          >
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </Select>

          <Input
            label="Prerequisites"
            optional
            placeholder="e.g., Operating Systems & Networking"
            value={prerequisites}
            onChange={(e) => setPrerequisites(e.target.value)}
            disabled={submittingStatus !== null}
          />
        </div>

        <Textarea
          label="Course Description & Completion Requirements"
          rows={4}
          required
          placeholder="Describe learning outcomes and passing requirements..."
          value={description}
          onChange={(e) => {
            setDescription(e.target.value);
            if (fieldErrors.description) {
              setFieldErrors((prev) => ({ ...prev, description: undefined }));
            }
          }}
          error={fieldErrors.description}
          disabled={submittingStatus !== null}
        />

        <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
          <Button
            type="button"
            variant="outline"
            isLoading={submittingStatus === 'Draft'}
            loadingText="Saving Draft..."
            disabled={submittingStatus !== null && submittingStatus !== 'Draft'}
            onClick={() => void handleAction('Draft')}
          >
            Save Draft
          </Button>
          <Button
            type="button"
            variant="primary"
            isLoading={submittingStatus === 'Published'}
            loadingText="Publishing..."
            disabled={submittingStatus !== null && submittingStatus !== 'Published'}
            onClick={() => void handleAction('Published')}
          >
            Publish Volume
          </Button>
        </div>
      </div>
    </Card>
  );
}

