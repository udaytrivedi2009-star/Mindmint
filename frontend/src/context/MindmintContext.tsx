import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  INITIAL_ADMIN_ROLES,
  INITIAL_ANNOUNCEMENTS,
  INITIAL_ASSESSMENT_RESULTS,
  INITIAL_AUDIT_LOGS,
  INITIAL_CERTIFICATES,
  INITIAL_COURSES,
  INITIAL_QUIZZES,
  INITIAL_STUDENTS,
  INITIAL_STUDENT_PROFILE,
} from '../data/mockData';
import {
  AdminRoleRecord,
  AnnouncementRecord,
  AuditLogEntry,
  CertificateRecord,
  Course,
  LessonItem,
  Quiz,
  QuizAttemptResult,
  QuizQuestion,
  StudentProfileState,
  StudentRecord,
} from '../types/mindmint';

interface ToastItem {
  id: string;
  message: string;
  tone: 'success' | 'error' | 'info';
}

interface DemoSessionState {
  role: 'student' | 'admin' | 'guest';
  displayName: string;
}

interface MindmintContextValue {
  courses: Course[];
  quizzes: Quiz[];
  students: StudentRecord[];
  certificates: CertificateRecord[];
  announcements: AnnouncementRecord[];
  adminRoles: AdminRoleRecord[];
  auditLogs: AuditLogEntry[];
  assessmentResults: typeof INITIAL_ASSESSMENT_RESULTS;
  studentProfile: StudentProfileState;
  lastQuizResult: QuizAttemptResult | null;
  lessonNotes: Record<string, string>;
  bookmarkedLessons: Record<string, boolean>;
  session: DemoSessionState;
  toasts: ToastItem[];
  notify: (message: string, tone?: ToastItem['tone']) => void;
  dismissToast: (id: string) => void;
  signInDemo: (role: 'student' | 'admin', displayName: string) => void;
  createDemoAccount: (name: string, email: string, track?: string) => void;
  signOutDemo: () => void;
  enrollCourse: (courseId: string) => void;
  toggleSaveCourseToShelf: (courseId: string) => void;
  removeShelfBookmark: (courseId: string) => void;
  toggleLessonComplete: (courseId: string, lessonId: string) => void;
  toggleLessonBookmark: (lessonId: string) => void;
  saveLessonNote: (lessonId: string, text: string) => void;
  submitQuizAttempt: (
    quizId: string,
    answers: Record<string, string>,
    flaggedIds: string[],
    elapsedSeconds: number
  ) => QuizAttemptResult;
  updateStudentProfile: (updates: Partial<StudentProfileState>) => void;
  toggleStudentStatus: (studentId: string) => void;
  updateStudentRecord: (studentId: string, updates: Partial<StudentRecord>) => void;
  saveCourse: (course: Partial<Course> & { id?: string; title: string }) => void;
  toggleCourseAdminStatus: (courseId: string, status: Course['adminStatus']) => void;
  deleteCourse: (courseId: string) => void;
  addChapterToCourse: (courseId: string, title: string, summary: string) => void;
  addLessonToChapter: (courseId: string, chapterId: string, lesson: Omit<LessonItem, 'id' | 'completed'>) => void;
  moveLessonOrder: (courseId: string, chapterId: string, lessonId: string, direction: 'up' | 'down') => void;
  updateLessonDetails: (courseId: string, lessonId: string, updates: Partial<LessonItem>) => void;
  saveQuizQuestion: (quizId: string, question: QuizQuestion) => void;
  createQuiz: (quiz: Omit<Quiz, 'id'>) => void;
  issueCertificate: (studentName: string, courseTitle: string, gradeLabel: string) => void;
  toggleCertificateStatus: (certId: string) => void;
  publishAnnouncement: (title: string, audience: string, message: string) => void;
  deleteAnnouncement: (id: string) => void;
  inviteAdministrator: (
    name: string,
    email: string,
    roleTitle: string,
    coursesPermission: AdminRoleRecord['coursesPermission'],
    examsPermission: AdminRoleRecord['examsPermission'],
    certificatesPermission: AdminRoleRecord['certificatesPermission']
  ) => void;
  updateAdminPermission: (
    adminId: string,
    field: 'coursesPermission' | 'examsPermission' | 'certificatesPermission',
    value: string
  ) => void;
}

const MindmintContext = createContext<MindmintContextValue | null>(null);

const PREFS_STORAGE_KEY = 'mindmint_demo_prefs_v1';

export const MindmintProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [courses, setCourses] = useState<Course[]>(INITIAL_COURSES);
  const [quizzes, setQuizzes] = useState<Quiz[]>(INITIAL_QUIZZES);
  const [students, setStudents] = useState<StudentRecord[]>(INITIAL_STUDENTS);
  const [certificates, setCertificates] = useState<CertificateRecord[]>(INITIAL_CERTIFICATES);
  const [announcements, setAnnouncements] = useState<AnnouncementRecord[]>(INITIAL_ANNOUNCEMENTS);
  const [adminRoles, setAdminRoles] = useState<AdminRoleRecord[]>(INITIAL_ADMIN_ROLES);
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>(INITIAL_AUDIT_LOGS);
  const [assessmentResults, setAssessmentResults] = useState(INITIAL_ASSESSMENT_RESULTS);
  const [lastQuizResult, setLastQuizResult] = useState<QuizAttemptResult | null>(null);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const [studentProfile, setStudentProfile] = useState<StudentProfileState>(() => {
    try {
      const raw = localStorage.getItem(PREFS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<StudentProfileState>;
        return {
          ...INITIAL_STUDENT_PROFILE,
          reminderEmails: parsed.reminderEmails ?? INITIAL_STUDENT_PROFILE.reminderEmails,
          highContrastReading:
            parsed.highContrastReading ?? INITIAL_STUDENT_PROFILE.highContrastReading,
          weeklyGoalHours: parsed.weeklyGoalHours ?? INITIAL_STUDENT_PROFILE.weeklyGoalHours,
          interests: parsed.interests ?? INITIAL_STUDENT_PROFILE.interests,
          background: parsed.background ?? INITIAL_STUDENT_PROFILE.background,
        };
      }
    } catch {
      // Ignore storage read errors in restricted contexts
    }
    return INITIAL_STUDENT_PROFILE;
  });

  const [lessonNotes, setLessonNotes] = useState<Record<string, string>>({
    'lesson-4-3': 'Always place the 4-argument error handler after all route definitions.',
  });

  const [bookmarkedLessons, setBookmarkedLessons] = useState<Record<string, boolean>>({
    'lesson-4-3': false,
  });

  const [session, setSession] = useState<DemoSessionState>({
    role: 'student',
    displayName: 'Aarav Sharma',
  });

  useEffect(() => {
    try {
      // Store only non-sensitive UI preferences in localStorage
      localStorage.setItem(
        PREFS_STORAGE_KEY,
        JSON.stringify({
          reminderEmails: studentProfile.reminderEmails,
          highContrastReading: studentProfile.highContrastReading,
          weeklyGoalHours: studentProfile.weeklyGoalHours,
          interests: studentProfile.interests,
          background: studentProfile.background,
        })
      );
    } catch {
      // Ignore storage write errors
    }
  }, [studentProfile]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const notify = useCallback(
    (message: string, tone: ToastItem['tone'] = 'success') => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev, { id, message, tone }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4000);
    },
    []
  );

  const signInDemo = useCallback(
    (role: 'student' | 'admin', displayName: string) => {
      setSession({ role, displayName });
      if (role === 'student' && displayName) {
        setStudentProfile((prev) => ({ ...prev, name: displayName }));
      }
      notify(`Signed in to ${role === 'admin' ? 'Administrator' : 'Student'} Portal (Demo).`);
    },
    [notify]
  );

  const createDemoAccount = useCallback(
    (name: string, email: string, track?: string) => {
      setSession({ role: 'student', displayName: name });
      setStudentProfile((prev) => ({
        ...prev,
        name,
        email,
        interests: track ? `${track}, Academic Foundations` : prev.interests,
      }));
      notify(`Library card created for ${name} (Demo).`);
    },
    [notify]
  );

  const signOutDemo = useCallback(() => {
    setSession({ role: 'guest', displayName: 'Guest Scholar' });
    notify('Signed out of Mindmint demo session.', 'info');
  }, [notify]);

  const enrollCourse = useCallback(
    (courseId: string) => {
      setCourses((prev) =>
        prev.map((c) =>
          c.id === courseId
            ? {
                ...c,
                enrollmentStatus: 'enrolled',
                lastAccessedLabel: 'Just added to shelf',
                enrollments: c.enrollments + 1,
              }
            : c
        )
      );
      notify('Volume placed onto your My Shelf.');
    },
    [notify]
  );

  const toggleSaveCourseToShelf = useCallback(
    (courseId: string) => {
      setCourses((prev) =>
        prev.map((c) => {
          if (c.id !== courseId) return c;
          const nextStatus = c.enrollmentStatus === 'saved' ? 'available' : 'saved';
          notify(
            nextStatus === 'saved'
              ? 'Volume bookmarked to My Shelf.'
              : 'Bookmark removed from My Shelf.',
            'info'
          );
          return { ...c, enrollmentStatus: nextStatus };
        })
      );
    },
    [notify]
  );

  const removeShelfBookmark = useCallback(
    (courseId: string) => {
      setCourses((prev) =>
        prev.map((c) => (c.id === courseId ? { ...c, enrollmentStatus: 'available' } : c))
      );
      notify('Bookmark removed from your shelf.', 'info');
    },
    [notify]
  );

  const toggleLessonComplete = useCallback(
    (courseId: string, lessonId: string) => {
      setCourses((prev) =>
        prev.map((course) => {
          if (course.id !== courseId) return course;
          let delta = 0;
          const chapters = course.chapters.map((ch) => ({
            ...ch,
            lessons: ch.lessons.map((lesson) => {
              if (lesson.id !== lessonId) return lesson;
              const nextCompleted = !lesson.completed;
              delta = nextCompleted ? 1 : -1;
              return { ...lesson, completed: nextCompleted };
            }),
          }));
          const completedLessons = Math.max(
            0,
            Math.min(course.totalLessons, course.completedLessons + delta)
          );
          const progress = Math.round((completedLessons / Math.max(1, course.totalLessons)) * 100);
          return {
            ...course,
            chapters,
            completedLessons,
            progress,
            enrollmentStatus: progress >= 100 ? 'completed' : 'enrolled',
          };
        })
      );
      notify('Lesson progress updated.');
    },
    [notify]
  );

  const toggleLessonBookmark = useCallback(
    (lessonId: string) => {
      setBookmarkedLessons((prev) => {
        const nextVal = !prev[lessonId];
        notify(nextVal ? 'Lesson bookmarked to your shelf.' : 'Bookmark removed.', 'info');
        return { ...prev, [lessonId]: nextVal };
      });
    },
    [notify]
  );

  const saveLessonNote = useCallback(
    (lessonId: string, text: string) => {
      setLessonNotes((prev) => ({ ...prev, [lessonId]: text }));
      notify('Margin note saved to your shelf.');
    },
    [notify]
  );

  const submitQuizAttempt = useCallback(
    (
      quizId: string,
      answers: Record<string, string>,
      flaggedIds: string[],
      elapsedSeconds: number
    ): QuizAttemptResult => {
      const quiz = quizzes.find((q) => q.id === quizId) ?? quizzes[0];
      let correctCount = 0;
      for (const q of quiz.questions) {
        if (answers[q.id] === q.correctOptionId) {
          correctCount += 1;
        }
      }
      const totalCount = quiz.questions.length;
      const scorePercent = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;
      const passed = scorePercent >= quiz.passingScore;

      const result: QuizAttemptResult = {
        quizId: quiz.id,
        quizTitle: quiz.title,
        courseId: quiz.courseId,
        courseTitle: quiz.courseTitle,
        answers,
        flaggedIds,
        elapsedSeconds,
        submittedAt: '18 Dec 2026',
        scorePercent,
        correctCount,
        totalCount,
        passed,
        passingScore: quiz.passingScore,
      };
      setLastQuizResult(result);

      setAssessmentResults((prev) => [
        {
          id: `res-${Date.now()}`,
          studentName: studentProfile.name,
          assessment: `${quiz.title}`,
          courseCategory: 'Engineering',
          score: scorePercent,
          status: passed ? ('Passed' as const) : ('Needs Review' as const),
          submittedAt: '18 Dec 2026',
        },
        ...prev,
      ]);

      return result;
    },
    [quizzes, studentProfile.name]
  );

  const updateStudentProfile = useCallback(
    (updates: Partial<StudentProfileState>) => {
      setStudentProfile((prev) => ({ ...prev, ...updates }));
      notify('Profile and reading preferences saved.');
    },
    [notify]
  );

  const toggleStudentStatus = useCallback(
    (studentId: string) => {
      setStudents((prev) =>
        prev.map((s) =>
          s.id === studentId
            ? { ...s, status: s.status === 'Active' ? 'Suspended' : 'Active' }
            : s
        )
      );
      notify('Student enrollment status updated.');
    },
    [notify]
  );

  const updateStudentRecord = useCallback(
    (studentId: string, updates: Partial<StudentRecord>) => {
      setStudents((prev) => prev.map((s) => (s.id === studentId ? { ...s, ...updates } : s)));
      notify('Scholar record updated.');
    },
    [notify]
  );

  const saveCourse = useCallback(
    (courseInput: Partial<Course> & { id?: string; title: string }) => {
      setCourses((prev) => {
        if (courseInput.id && prev.some((c) => c.id === courseInput.id)) {
          return prev.map((c) => (c.id === courseInput.id ? { ...c, ...courseInput } : c));
        }
        const slug = courseInput.title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, '');
        const newCourse: Course = {
          id: slug || `course-${Date.now()}`,
          title: courseInput.title,
          shortSpineTitle: courseInput.title.slice(0, 18),
          volumeCode: `Vol. ${prev.length + 1}`,
          category: courseInput.category ?? 'Software Engineering',
          categoryKey: courseInput.categoryKey ?? 'Engineering',
          instructor: courseInput.instructor ?? 'Prof. Arvind Rao',
          department: 'Dept. of Computing',
          difficulty: courseInput.difficulty ?? 'Intermediate',
          durationHours: courseInput.durationHours ?? 18,
          totalLessons: courseInput.totalLessons ?? 24,
          completedLessons: 0,
          assessmentsCount: 4,
          progress: 0,
          rating: 4.8,
          reviewCount: 0,
          enrollments: 0,
          description:
            courseInput.description ||
            'Structured academic volume with guided chapters, study materials, and assessments.',
          prerequisites: courseInput.prerequisites || 'None',
          objectives: ['Master core principles and complete applied exercises'],
          completionRequirements: ['Complete all chapter lessons', 'Pass Final Exam (>= 75%)'],
          spineVariant: 'green',
          enrollmentStatus: 'available',
          adminStatus: courseInput.adminStatus ?? 'Draft',
          lastAccessedLabel: 'Newly Created',
          currentLessonId: 'lesson-1-1',
          createdAt: '2026-12-18',
          chapters: [],
        };
        return [newCourse, ...prev];
      });
      notify(
        courseInput.adminStatus === 'Published'
          ? 'Course volume published to catalogue.'
          : 'Course draft saved.'
      );
    },
    [notify]
  );

  const toggleCourseAdminStatus = useCallback(
    (courseId: string, status: Course['adminStatus']) => {
      setCourses((prev) =>
        prev.map((c) => (c.id === courseId ? { ...c, adminStatus: status } : c))
      );
      notify(`Course status changed to ${status}.`);
    },
    [notify]
  );

  const deleteCourse = useCallback(
    (courseId: string) => {
      setCourses((prev) => prev.filter((c) => c.id !== courseId));
      notify('Course removed from demo catalogue.', 'info');
    },
    [notify]
  );

  const addChapterToCourse = useCallback(
    (courseId: string, title: string, summary: string) => {
      setCourses((prev) =>
        prev.map((c) => {
          if (c.id !== courseId) return c;
          const newChapter = {
            id: `ch-${Date.now()}`,
            title,
            summary,
            status: 'Upcoming' as const,
            lessonCount: 0,
            lessons: [],
          };
          return { ...c, chapters: [...c.chapters, newChapter] };
        })
      );
      notify('New chapter added to course structure.');
    },
    [notify]
  );

  const addLessonToChapter = useCallback(
    (
      courseId: string,
      chapterId: string,
      lessonInput: Omit<LessonItem, 'id' | 'completed'>
    ) => {
      setCourses((prev) =>
        prev.map((c) => {
          if (c.id !== courseId) return c;
          const newLesson: LessonItem = {
            ...lessonInput,
            id: `lesson-${Date.now()}`,
            completed: false,
          };
          return {
            ...c,
            totalLessons: c.totalLessons + 1,
            chapters: c.chapters.map((ch) =>
              ch.id === chapterId
                ? {
                    ...ch,
                    lessonCount: ch.lessonCount + 1,
                    lessons: [...ch.lessons, newLesson],
                  }
                : ch
            ),
          };
        })
      );
      notify('Lesson added to chapter.');
    },
    [notify]
  );

  const moveLessonOrder = useCallback(
    (courseId: string, chapterId: string, lessonId: string, direction: 'up' | 'down') => {
      setCourses((prev) =>
        prev.map((c) => {
          if (c.id !== courseId) return c;
          return {
            ...c,
            chapters: c.chapters.map((ch) => {
              if (ch.id !== chapterId) return ch;
              const idx = ch.lessons.findIndex((l) => l.id === lessonId);
              if (idx === -1) return ch;
              const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
              if (targetIdx < 0 || targetIdx >= ch.lessons.length) return ch;
              const updated = [...ch.lessons];
              const [moved] = updated.splice(idx, 1);
              updated.splice(targetIdx, 0, moved);
              return { ...ch, lessons: updated };
            }),
          };
        })
      );
      notify('Lesson order updated.', 'info');
    },
    [notify]
  );

  const updateLessonDetails = useCallback(
    (courseId: string, lessonId: string, updates: Partial<LessonItem>) => {
      setCourses((prev) =>
        prev.map((c) => {
          if (c.id !== courseId) return c;
          return {
            ...c,
            chapters: c.chapters.map((ch) => ({
              ...ch,
              lessons: ch.lessons.map((l) => (l.id === lessonId ? { ...l, ...updates } : l)),
            })),
          };
        })
      );
      notify('Lesson changes published to reading room.');
    },
    [notify]
  );

  const saveQuizQuestion = useCallback(
    (quizId: string, question: QuizQuestion) => {
      setQuizzes((prev) =>
        prev.map((q) => {
          if (q.id !== quizId) return q;
          const exists = q.questions.some((item) => item.id === question.id);
          return {
            ...q,
            questions: exists
              ? q.questions.map((item) => (item.id === question.id ? question : item))
              : [...q.questions, question],
          };
        })
      );
      notify('Question saved to examination bank.');
    },
    [notify]
  );

  const createQuiz = useCallback(
    (quizInput: Omit<Quiz, 'id'>) => {
      const newQuiz: Quiz = {
        ...quizInput,
        id: `quiz-${Date.now()}`,
      };
      setQuizzes((prev) => [newQuiz, ...prev]);
      notify('New assessment created in examination bank.');
    },
    [notify]
  );

  const issueCertificate = useCallback(
    (studentName: string, courseTitle: string, gradeLabel: string) => {
      const newId = `MM-CERT-2026-${Math.floor(8850 + Math.random() * 140)}`;
      const newCert: CertificateRecord = {
        id: newId,
        studentId: 'STU-2026-0412',
        studentName,
        courseId: 'custom-course',
        courseTitle,
        issuedDate: '18 Dec 2026',
        status: 'Verified',
        gradeLabel,
        isDemo: true,
      };
      setCertificates((prev) => [newCert, ...prev]);
      setAuditLogs((prev) => [
        {
          id: `log-${Date.now()}`,
          timestamp: '18 Dec 2026 · 18:15',
          actorCode: 'ADM-001',
          actorName: 'Dr. Meera Kulkarni',
          action: `issued demo Certificate ${newId} to ${studentName}`,
        },
        ...prev,
      ]);
      notify(`Demo certificate ${newId} issued.`);
    },
    [notify]
  );

  const toggleCertificateStatus = useCallback(
    (certId: string) => {
      setCertificates((prev) =>
        prev.map((cert) =>
          cert.id === certId
            ? { ...cert, status: cert.status === 'Verified' ? 'Revoked' : 'Verified' }
            : cert
        )
      );
      notify('Certificate status updated.');
    },
    [notify]
  );

  const publishAnnouncement = useCallback(
    (title: string, audience: string, message: string) => {
      const next: AnnouncementRecord = {
        id: `ann-${Date.now()}`,
        title,
        audience,
        message,
        publishedAt: '18 Dec 2026',
        status: 'Published',
        author: 'Dr. Meera Kulkarni',
      };
      setAnnouncements((prev) => [next, ...prev]);
      notify('Library notice published to audience.');
    },
    [notify]
  );

  const deleteAnnouncement = useCallback(
    (id: string) => {
      setAnnouncements((prev) => prev.filter((a) => a.id !== id));
      notify('Notice removed from history.', 'info');
    },
    [notify]
  );

  const inviteAdministrator = useCallback(
    (
      name: string,
      email: string,
      roleTitle: string,
      coursesPermission: AdminRoleRecord['coursesPermission'],
      examsPermission: AdminRoleRecord['examsPermission'],
      certificatesPermission: AdminRoleRecord['certificatesPermission']
    ) => {
      const code = `ADM-0${adminRoles.length + 10}`;
      const newAdmin: AdminRoleRecord = {
        id: code,
        name,
        email,
        roleTitle,
        coursesPermission,
        examsPermission,
        certificatesPermission,
        active: true,
      };
      setAdminRoles((prev) => [...prev, newAdmin]);
      setAuditLogs((prev) => [
        {
          id: `log-${Date.now()}`,
          timestamp: '18 Dec 2026 · 18:18',
          actorCode: 'ADM-001',
          actorName: 'Dr. Meera Kulkarni',
          action: `invited ${name} as ${roleTitle} (local UI simulation)`,
        },
        ...prev,
      ]);
      notify(`Administrator role added for ${name}.`);
    },
    [adminRoles.length, notify]
  );

  const updateAdminPermission = useCallback(
    (
      adminId: string,
      field: 'coursesPermission' | 'examsPermission' | 'certificatesPermission',
      value: string
    ) => {
      setAdminRoles((prev) =>
        prev.map((a) => (a.id === adminId ? { ...a, [field]: value } : a))
      );
      notify('Role permission simulation updated.', 'info');
    },
    [notify]
  );

  return (
    <MindmintContext.Provider
      value={{
        courses,
        quizzes,
        students,
        certificates,
        announcements,
        adminRoles,
        auditLogs,
        assessmentResults,
        studentProfile,
        lastQuizResult,
        lessonNotes,
        bookmarkedLessons,
        session,
        toasts,
        notify,
        dismissToast,
        signInDemo,
        createDemoAccount,
        signOutDemo,
        enrollCourse,
        toggleSaveCourseToShelf,
        removeShelfBookmark,
        toggleLessonComplete,
        toggleLessonBookmark,
        saveLessonNote,
        submitQuizAttempt,
        updateStudentProfile,
        toggleStudentStatus,
        updateStudentRecord,
        saveCourse,
        toggleCourseAdminStatus,
        deleteCourse,
        addChapterToCourse,
        addLessonToChapter,
        moveLessonOrder,
        updateLessonDetails,
        saveQuizQuestion,
        createQuiz,
        issueCertificate,
        toggleCertificateStatus,
        publishAnnouncement,
        deleteAnnouncement,
        inviteAdministrator,
        updateAdminPermission,
      }}
    >
      {children}
    </MindmintContext.Provider>
  );
};

export function useMindmint(): MindmintContextValue {
  const ctx = useContext(MindmintContext);
  if (!ctx) throw new Error('useMindmint must be used inside MindmintProvider');
  return ctx;
}
