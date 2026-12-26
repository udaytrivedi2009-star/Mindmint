import React, { useState } from 'react';
import { AdminLayout } from '../../layouts/AdminLayout';
import { CertificatePreview } from '../../components/ui/CertificatePreview';
import { ConfirmationDialog } from '../../components/ui/ConfirmationDialog';
import { Modal } from '../../components/ui/Modal';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { useMindmint } from '../../context/MindmintContext';
import { CertificateRecord } from '../../types/mindmint';

export const CertificateManagementPage: React.FC = () => {
  const { certificates, courses, students, issueCertificate, toggleCertificateStatus } =
    useMindmint();

  const [previewCert, setPreviewCert] = useState<CertificateRecord | null>(null);
  const [revokeTarget, setRevokeTarget] = useState<CertificateRecord | null>(null);
  const [issueOpen, setIssueOpen] = useState(false);

  const [studentName, setStudentName] = useState(students[0]?.name ?? 'Aarav Sharma');
  const [courseTitle, setCourseTitle] = useState(courses[0]?.title ?? 'Full-Stack Web Development');
  const [gradeLabel, setGradeLabel] = useState('Distinction (92%)');

  return (
    <AdminLayout
      title="Certificate Registry & Templates"
      headerRight={
        <button
          type="button"
          onClick={() => setIssueOpen(true)}
          className="px-gutter-lg py-gutter-xs min-h-[40px] rounded bg-antique-brass-gold text-on-antique-brass-gold font-label text-label-lg hover:opacity-90"
        >
          Issue Certificate
        </button>
      }
    >
      <div className="p-gutter-lg lg:p-gutter-xl max-w-7xl w-full mx-auto flex flex-col gap-gutter-lg">
        <div className="p-gutter-sm rounded bg-surface-container border border-outline-variant font-body text-body-sm text-muted">
          Demonstration Registry: Issuing or revoking certificates updates local frontend state
          only; no server-side cryptographic signing or external registry calls are performed.
        </div>

        <section className="bg-surface-container border border-outline-variant rounded-lg overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse tabular-nums">
              <thead className="bg-deep-library-green text-on-deep-library-green">
                <tr>
                  <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md">
                    Certificate ID
                  </th>
                  <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md">
                    Recipient
                  </th>
                  <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md">
                    Course
                  </th>
                  <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md">
                    Issued Date
                  </th>
                  <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md">
                    Status
                  </th>
                  <th
                    scope="col"
                    className="px-gutter-md py-gutter-sm font-label text-label-md text-right"
                  >
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant font-body text-body-md">
                {certificates.map((cert) => (
                  <tr key={cert.id} className="hover:bg-surface-container-low">
                    <td className="px-gutter-md py-gutter-sm font-mono text-mono-sm">{cert.id}</td>
                    <td className="px-gutter-md py-gutter-sm font-medium">{cert.studentName}</td>
                    <td className="px-gutter-md py-gutter-sm">{cert.courseTitle}</td>
                    <td className="px-gutter-md py-gutter-sm">{cert.issuedDate}</td>
                    <td className="px-gutter-md py-gutter-sm">
                      <StatusBadge variant={cert.status === 'Verified' ? 'success' : 'error'}>
                        {cert.status}
                      </StatusBadge>
                    </td>
                    <td className="px-gutter-md py-gutter-sm text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => setPreviewCert(cert)}
                        className="font-label text-label-md text-deep-library-green hover:underline mr-3"
                      >
                        Preview
                      </button>
                      <button
                        type="button"
                        onClick={() => setRevokeTarget(cert)}
                        className={`font-label text-label-md hover:underline ${
                          cert.status === 'Verified'
                            ? 'text-muted-burgundy'
                            : 'text-deep-library-green'
                        }`}
                      >
                        {cert.status === 'Verified' ? 'Revoke' : 'Reinstate'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      <Modal
        open={Boolean(previewCert)}
        onClose={() => setPreviewCert(null)}
        title="Certificate Template Preview"
        maxWidthClass="max-w-3xl"
      >
        {previewCert && <CertificatePreview certificate={previewCert} />}
      </Modal>

      <Modal
        open={issueOpen}
        onClose={() => setIssueOpen(false)}
        title="Issue Demo Certificate"
        maxWidthClass="max-w-md"
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            issueCertificate(studentName, courseTitle, gradeLabel);
            setIssueOpen(false);
          }}
          className="flex flex-col gap-gutter-md"
        >
          <label className="flex flex-col gap-1">
            <span className="font-label text-label-md text-deep-library-green">Recipient</span>
            <select
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              className="min-h-[44px] px-gutter-md rounded bg-surface-container-high border border-outline-variant"
            >
              {students.map((s) => (
                <option key={s.id} value={s.name}>
                  {s.name} ({s.id})
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1">
            <span className="font-label text-label-md text-deep-library-green">Course Volume</span>
            <select
              value={courseTitle}
              onChange={(e) => setCourseTitle(e.target.value)}
              className="min-h-[44px] px-gutter-md rounded bg-surface-container-high border border-outline-variant"
            >
              {courses.map((c) => (
                <option key={c.id} value={c.title}>
                  {c.title}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1">
            <span className="font-label text-label-md text-deep-library-green">
              Honors / Grade
            </span>
            <input
              type="text"
              value={gradeLabel}
              onChange={(e) => setGradeLabel(e.target.value)}
              className="min-h-[44px] px-gutter-md rounded bg-surface-container-high border border-outline-variant"
            />
          </label>
          <div className="flex justify-end gap-gutter-sm pt-2">
            <button
              type="button"
              onClick={() => setIssueOpen(false)}
              className="px-gutter-md py-gutter-xs min-h-[40px] rounded border border-outline-variant font-label text-label-md"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-gutter-lg py-gutter-xs min-h-[40px] rounded bg-antique-brass-gold text-on-antique-brass-gold font-label text-label-lg"
            >
              Issue Demo Certificate
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmationDialog
        open={Boolean(revokeTarget)}
        onClose={() => setRevokeTarget(null)}
        onConfirm={() => revokeTarget && toggleCertificateStatus(revokeTarget.id)}
        title={
          revokeTarget?.status === 'Verified'
            ? 'Revoke Demonstration Certificate?'
            : 'Reinstate Demonstration Certificate?'
        }
        description={`Update verification status for ${revokeTarget?.id} (${revokeTarget?.studentName}) in local demonstration state?`}
        confirmLabel={revokeTarget?.status === 'Verified' ? 'Revoke' : 'Reinstate'}
        destructive={revokeTarget?.status === 'Verified'}
      />
    </AdminLayout>
  );
};
