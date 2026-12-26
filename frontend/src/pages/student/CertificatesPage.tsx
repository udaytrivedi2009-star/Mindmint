import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Copy, Lock, Printer } from 'lucide-react';
import { StudentLayout } from '../../layouts/StudentLayout';
import { CertificatePreview } from '../../components/ui/CertificatePreview';
import { Modal } from '../../components/ui/Modal';
import { useMindmint } from '../../context/MindmintContext';

export const CertificatesPage: React.FC = () => {
  const { certificates, courses, studentProfile, notify } = useMindmint();
  const [previewOpen, setPreviewOpen] = useState(false);

  const earnedList = certificates.filter(
    (c) => c.studentName === studentProfile.name || c.studentId === studentProfile.id
  );
  const [selectedCertId, setSelectedCertId] = useState<string>('');
  const featuredCert =
    earnedList.find((c) => c.id === selectedCertId) ?? earnedList[0] ?? certificates[0];

  const handleCopyId = async (id: string) => {
    try {
      await navigator.clipboard?.writeText(id);
      notify(`Copied credential ID ${id} to clipboard.`);
    } catch {
      notify(`Credential ID: ${id}`, 'info');
    }
  };

  const inProgressCourses = courses.filter((c) => c.enrollmentStatus === 'enrolled');

  return (
    <StudentLayout
      headerTitle="Certificate Gallery"
      headerRightSlot={
        <span className="font-label text-label-md text-muted tabular-nums">
          {earnedList.length} Earned · {inProgressCourses.length} In Progress
        </span>
      }
    >
      <div className="p-gutter-lg lg:p-gutter-xl max-w-7xl w-full mx-auto flex flex-col gap-gutter-xl">
        <div className="p-gutter-sm rounded bg-surface-container border border-outline-variant font-body text-body-sm text-muted">
          Demonstration Credentials: Sample certificates shown below represent local frontend
          demonstration data and are not backed by an external credential authority.
        </div>

        {/* Earned Certificate Showcase */}
        {featuredCert && (
          <section className="flex flex-col gap-gutter-md">
            {earnedList.length > 1 && (
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <span className="font-label text-label-md text-deep-library-green">
                  Select Credential:
                </span>
                {earnedList.map((cert) => (
                  <button
                    key={cert.id}
                    type="button"
                    onClick={() => setSelectedCertId(cert.id)}
                    className={`px-gutter-md py-1.5 rounded font-label text-label-sm border transition-colors ${
                      cert.id === featuredCert.id
                        ? 'bg-deep-library-green text-on-deep-library-green border-antique-brass-gold'
                        : 'bg-surface-container text-deep-library-green border-outline-variant hover:border-antique-brass-gold'
                    }`}
                  >
                    {cert.courseTitle}
                  </button>
                ))}
              </div>
            )}
            <CertificatePreview certificate={featuredCert} />
            <div className="flex flex-wrap justify-center gap-gutter-md">
              <button
                type="button"
                onClick={() => setPreviewOpen(true)}
                className="px-gutter-lg py-gutter-sm min-h-[44px] rounded bg-antique-brass-gold text-on-antique-brass-gold font-label text-label-lg hover:opacity-90"
              >
                View Full Certificate
              </button>
              <button
                type="button"
                onClick={() => handleCopyId(featuredCert.id)}
                className="inline-flex items-center gap-2 px-gutter-lg py-gutter-sm min-h-[44px] rounded border border-outline-variant bg-surface-container text-deep-library-green font-label text-label-lg hover:border-antique-brass-gold"
              >
                <Copy className="w-4 h-4" />
                <span>Copy Credential ID</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  const html = `<!doctype html><html><head><meta charset="utf-8"><title>${featuredCert.id} - Mindmint Certificate</title><style>body{font-family:Georgia,serif;background:#EFE5CA;color:#161817;padding:48px;text-align:center}.frame{max-width:760px;margin:0 auto;border:6px solid #C69B4B;padding:40px;background:#FAF0D5}h1{color:#213C37}.meta{font-family:monospace;color:#4C4733;margin-top:24px}</style></head><body><div class="frame"><p>DEMO CREDENTIAL — MINDMINT DIGITAL LIBRARY</p><h1>${featuredCert.courseTitle}</h1><p>Presented to <strong>${featuredCert.studentName}</strong> for completing all required chapters and passing the final examination (${featuredCert.gradeLabel}).</p><div class="meta">ID: ${featuredCert.id} · Issued: ${featuredCert.issuedDate} · Scholar: ${featuredCert.studentId}</div></div></body></html>`;
                  const blob = new Blob([html], { type: 'text/html;charset=utf-8;' });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = `${featuredCert.id}.html`;
                  a.click();
                  URL.revokeObjectURL(url);
                  notify(`Certificate ${featuredCert.id} downloaded for print/export ✓`);
                }}
                className="px-gutter-lg py-gutter-sm min-h-[44px] rounded bg-deep-library-green text-on-deep-library-green font-label text-label-lg hover:bg-surface-dark"
              >
                Download Certificate
              </button>
            </div>
          </section>
        )}

        {/* Upcoming Certificates */}
        <section className="flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-md text-deep-library-green">
            Upcoming Certificates
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            {inProgressCourses.map((course) => {
              const remaining = Math.max(0, course.totalLessons - course.completedLessons);
              return (
                <article
                  key={course.id}
                  className="bg-surface-container border border-outline-variant rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-md opacity-90"
                >
                  <div>
                    <div className="flex items-center justify-between mb-gutter-xs">
                      <Lock className="w-4 h-4 text-muted" aria-hidden="true" />
                      <span className="font-label text-label-sm text-muted tabular-nums">
                        {course.progress}% Complete
                      </span>
                    </div>
                    <h3 className="font-headline text-headline-sm text-deep-library-green">
                      {course.title}
                    </h3>
                    <p className="font-body text-body-sm text-muted mt-1">
                      {remaining} lessons &amp; final exam remaining
                    </p>
                  </div>
                  <Link
                    to={`/student/lessons/${course.currentLessonId}`}
                    className="font-label text-label-md text-deep-library-green hover:underline"
                  >
                    Resume Course →
                  </Link>
                </article>
              );
            })}
          </div>
        </section>
      </div>

      <Modal
        open={previewOpen}
        onClose={() => setPreviewOpen(false)}
        title="Printable Demonstration Certificate"
        maxWidthClass="max-w-3xl"
      >
        {featuredCert && <CertificatePreview certificate={featuredCert} />}
        <div className="flex justify-end gap-gutter-sm pt-gutter-sm no-print">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-gutter-lg py-gutter-xs min-h-[40px] rounded bg-deep-library-green text-on-deep-library-green font-label text-label-lg"
          >
            <Printer className="w-4 h-4" />
            <span>Print Certificate</span>
          </button>
        </div>
      </Modal>
    </StudentLayout>
  );
};
