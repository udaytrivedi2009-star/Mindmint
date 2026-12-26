import React, { useState } from 'react';
import { AdminLayout } from '../../layouts/AdminLayout';
import { Modal } from '../../components/ui/Modal';
import { useMindmint } from '../../context/MindmintContext';
import { AdminRoleRecord } from '../../types/mindmint';

export const AdminSettingsRolesPage: React.FC = () => {
  const { adminRoles, auditLogs, inviteAdministrator, updateAdminPermission, notify } =
    useMindmint();

  const [inviteOpen, setInviteOpen] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [roleTitle, setRoleTitle] = useState('Curriculum Reviewer');

  const [academicTerm, setAcademicTerm] = useState('Autumn Semester 2026');
  const [defaultPassScore, setDefaultPassScore] = useState(70);

  return (
    <AdminLayout
      title="Admin Settings & Role Governance"
      headerRight={
        <button
          type="button"
          onClick={() => setInviteOpen(true)}
          className="px-gutter-lg py-gutter-xs min-h-[40px] rounded bg-antique-brass-gold text-on-antique-brass-gold font-label text-label-lg hover:opacity-90"
        >
          + Invite Administrator
        </button>
      }
    >
      <div className="p-gutter-lg lg:p-gutter-xl max-w-6xl w-full mx-auto flex flex-col gap-gutter-xl">
        <div className="p-gutter-sm rounded bg-surface-container border border-outline-variant font-body text-body-sm text-muted">
          Local UI Simulation: Role and permission selectors demonstrate the governance interface in
          local state only and do not enforce server-side access controls.
        </div>

        <section className="bg-surface-container border border-outline-variant rounded-lg overflow-hidden shadow-sm">
          <div className="p-gutter-md border-b border-outline-variant">
            <h2 className="font-headline text-headline-sm text-deep-library-green">
              Authorized Administrators &amp; Role Matrix
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-deep-library-green text-on-deep-library-green">
                <tr>
                  <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md">
                    Administrator
                  </th>
                  <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md">
                    Role
                  </th>
                  <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md">
                    Courses
                  </th>
                  <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md">
                    Exams
                  </th>
                  <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md">
                    Certificates
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant font-body text-body-md">
                {adminRoles.map((admin) => (
                  <tr key={admin.id} className="hover:bg-surface-container-low">
                    <td className="px-gutter-md py-gutter-sm font-medium">{admin.name}</td>
                    <td className="px-gutter-md py-gutter-sm">{admin.roleTitle}</td>
                    <td className="px-gutter-md py-gutter-sm">
                      <select
                        aria-label={`Courses permission for ${admin.name}`}
                        value={admin.coursesPermission}
                        onChange={(e) =>
                          updateAdminPermission(admin.id, 'coursesPermission', e.target.value)
                        }
                        className="rounded border border-outline-variant bg-surface-container-high px-2 py-1 font-label text-label-sm text-deep-library-green"
                      >
                        <option value="Full Access">Full Access</option>
                        <option value="Edit & Publish">Edit &amp; Publish</option>
                        <option value="View Only">View Only</option>
                      </select>
                    </td>
                    <td className="px-gutter-md py-gutter-sm">
                      <select
                        aria-label={`Exams permission for ${admin.name}`}
                        value={admin.examsPermission}
                        onChange={(e) =>
                          updateAdminPermission(admin.id, 'examsPermission', e.target.value)
                        }
                        className="rounded border border-outline-variant bg-surface-container-high px-2 py-1 font-label text-label-sm text-deep-library-green"
                      >
                        <option value="Full Access">Full Access</option>
                        <option value="Edit">Edit</option>
                        <option value="View Only">View Only</option>
                      </select>
                    </td>
                    <td className="px-gutter-md py-gutter-sm">
                      <select
                        aria-label={`Certificates permission for ${admin.name}`}
                        value={admin.certificatesPermission}
                        onChange={(e) =>
                          updateAdminPermission(
                            admin.id,
                            'certificatesPermission',
                            e.target.value
                          )
                        }
                        className="rounded border border-outline-variant bg-surface-container-high px-2 py-1 font-label text-label-sm text-deep-library-green"
                      >
                        <option value="Issue & Revoke">Issue &amp; Revoke</option>
                        <option value="Issue">Issue</option>
                        <option value="View Only">View Only</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Platform Preferences */}
        <section className="bg-surface-container border border-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-sm text-deep-library-green border-b border-outline-variant pb-gutter-xs">
            Platform Academic Preferences
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md text-deep-library-green">
                Active Academic Term
              </span>
              <input
                type="text"
                value={academicTerm}
                onChange={(e) => setAcademicTerm(e.target.value)}
                className="min-h-[44px] px-gutter-md rounded bg-surface-container-high border border-outline-variant"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md text-deep-library-green">
                Default Quiz Passing Score (%)
              </span>
              <input
                type="number"
                min={50}
                max={100}
                value={defaultPassScore}
                onChange={(e) => setDefaultPassScore(Number(e.target.value))}
                className="min-h-[44px] px-gutter-md rounded bg-surface-container-high border border-outline-variant tabular-nums"
              />
            </label>
          </div>
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => notify('Platform preferences saved in local demo state.')}
              className="px-gutter-lg py-gutter-xs min-h-[40px] rounded bg-deep-library-green text-on-deep-library-green font-label text-label-lg"
            >
              Save Platform Preferences
            </button>
          </div>
        </section>

        {/* Security Audit Log */}
        <section className="bg-surface-container border border-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-sm text-deep-library-green">
            Security Audit Log
          </h2>
          {auditLogs.map((log) => (
            <p key={log.id} className="font-mono text-mono-sm text-muted">
              [{log.timestamp}] {log.actorCode} ({log.actorName}) {log.action}
            </p>
          ))}
        </section>
      </div>

      <Modal
        open={inviteOpen}
        onClose={() => setInviteOpen(false)}
        title="Invite Administrator (Demo)"
        maxWidthClass="max-w-md"
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!name.trim() || !email.trim()) return;
            inviteAdministrator(
              name.trim(),
              email.trim(),
              roleTitle as AdminRoleRecord['roleTitle'],
              'Edit & Publish',
              'Edit',
              'View Only'
            );
            setName('');
            setEmail('');
            setInviteOpen(false);
          }}
          className="flex flex-col gap-gutter-md"
        >
          <label className="flex flex-col gap-1">
            <span className="font-label text-label-md text-deep-library-green">Full Name</span>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Dr. Rajesh Verma"
              className="min-h-[44px] px-gutter-md rounded bg-surface-container-high border border-outline-variant"
            />
          </label>
          <label className="flex flex-col gap-1">
            <span className="font-label text-label-md text-deep-library-green">
              Academic Email
            </span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="rajesh.verma@mindmint.edu"
              className="min-h-[44px] px-gutter-md rounded bg-surface-container-high border border-outline-variant"
            />
          </label>
          <label className="flex flex-col gap-1">
            <span className="font-label text-label-md text-deep-library-green">Role Title</span>
            <input
              type="text"
              required
              value={roleTitle}
              onChange={(e) => setRoleTitle(e.target.value)}
              className="min-h-[44px] px-gutter-md rounded bg-surface-container-high border border-outline-variant"
            />
          </label>
          <div className="flex justify-end gap-gutter-sm pt-2">
            <button
              type="button"
              onClick={() => setInviteOpen(false)}
              className="px-gutter-md py-gutter-xs min-h-[40px] rounded border border-outline-variant font-label text-label-md"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-gutter-lg py-gutter-xs min-h-[40px] rounded bg-antique-brass-gold text-on-antique-brass-gold font-label text-label-lg"
            >
              Add Role
            </button>
          </div>
        </form>
      </Modal>
    </AdminLayout>
  );
};
