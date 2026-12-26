import React, { useMemo, useState } from 'react';
import { AdminLayout } from '../../layouts/AdminLayout';
import { Modal } from '../../components/ui/Modal';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { EmptyState } from '../../components/ui/EmptyState';
import { useMindmint } from '../../context/MindmintContext';
import { StudentRecord } from '../../types/mindmint';

export const StudentManagementPage: React.FC = () => {
  const { students, toggleStudentStatus, updateStudentRecord } = useMindmint();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'Active' | 'Suspended'>('all');
  const [sortKey, setSortKey] = useState<'name' | 'progress' | 'id'>('name');
  const [page, setPage] = useState(1);
  const [selectedStudent, setSelectedStudent] = useState<StudentRecord | null>(null);
  const [editTrack, setEditTrack] = useState('');

  const pageSize = 3;

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    const list = students.filter((s) => {
      const matchQ =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.id.toLowerCase().includes(q) ||
        s.email.toLowerCase().includes(q);
      const matchStatus = statusFilter === 'all' || s.status === statusFilter;
      return matchQ && matchStatus;
    });
    return [...list].sort((a, b) => {
      if (sortKey === 'progress') return b.averageProgress - a.averageProgress;
      if (sortKey === 'id') return a.id.localeCompare(b.id);
      return a.name.localeCompare(b.name);
    });
  }, [students, search, statusFilter, sortKey]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice((safePage - 1) * pageSize, safePage * pageSize);

  const openModal = (stu: StudentRecord) => {
    setSelectedStudent(stu);
    setEditTrack(stu.track);
  };

  return (
    <AdminLayout
      title="Student Directory & Management"
      headerRight={
        <span className="font-label text-label-md text-muted tabular-nums">
          {students.length} Sample Scholars (14,280 Directory)
        </span>
      }
    >
      <div className="p-gutter-lg lg:p-gutter-xl max-w-7xl w-full mx-auto flex flex-col gap-gutter-lg">
        <div className="flex flex-wrap items-center justify-between gap-gutter-md">
          <div className="flex flex-wrap gap-gutter-sm w-full sm:w-auto">
            <input
              type="search"
              aria-label="Search students by name, ID, or email"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search by name, ID, or email..."
              className="min-h-[40px] w-full sm:w-72 px-gutter-md rounded bg-surface-container-high border border-outline-variant font-body text-body-md"
            />
            <select
              aria-label="Filter by status"
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value as 'all' | 'Active' | 'Suspended');
                setPage(1);
              }}
              className="min-h-[40px] px-gutter-md rounded bg-surface-container-high border border-outline-variant font-body text-body-sm"
            >
              <option value="all">All Statuses</option>
              <option value="Active">Active</option>
              <option value="Suspended">Suspended</option>
            </select>
            <select
              aria-label="Sort students"
              value={sortKey}
              onChange={(e) => setSortKey(e.target.value as 'name' | 'progress' | 'id')}
              className="min-h-[40px] px-gutter-md rounded bg-surface-container-high border border-outline-variant font-body text-body-sm"
            >
              <option value="name">Sort: Name</option>
              <option value="progress">Sort: Highest Progress</option>
              <option value="id">Sort: Student ID</option>
            </select>
          </div>
        </div>

        {paginated.length > 0 ? (
          <div className="bg-surface-container border border-outline-variant rounded-lg overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse tabular-nums">
                <thead className="bg-deep-library-green text-on-deep-library-green border-b border-antique-brass-gold/50">
                  <tr>
                    <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md">
                      Student ID
                    </th>
                    <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md">
                      Name &amp; Email
                    </th>
                    <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md">
                      Registered
                    </th>
                    <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md">
                      Enrolled
                    </th>
                    <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md">
                      Progress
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
                  {paginated.map((stu) => (
                    <tr key={stu.id} className="hover:bg-surface-container-low transition-colors">
                      <td className="px-gutter-md py-gutter-sm font-mono text-mono-sm">{stu.id}</td>
                      <td className="px-gutter-md py-gutter-sm">
                        <strong>{stu.name}</strong>
                        <br />
                        <span className="text-body-sm text-muted">{stu.email}</span>
                      </td>
                      <td className="px-gutter-md py-gutter-sm">{stu.registeredDate}</td>
                      <td className="px-gutter-md py-gutter-sm">{stu.enrolledCount} courses</td>
                      <td className="px-gutter-md py-gutter-sm">{stu.averageProgress}%</td>
                      <td className="px-gutter-md py-gutter-sm">
                        <StatusBadge variant={stu.status === 'Active' ? 'success' : 'error'}>
                          {stu.status}
                        </StatusBadge>
                      </td>
                      <td className="px-gutter-md py-gutter-sm text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => openModal(stu)}
                          className="font-label text-label-md text-deep-library-green hover:underline mr-3"
                        >
                          View / Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleStudentStatus(stu.id)}
                          className={`font-label text-label-md hover:underline ${
                            stu.status === 'Active'
                              ? 'text-muted-burgundy'
                              : 'text-deep-library-green'
                          }`}
                        >
                          {stu.status === 'Active' ? 'Suspend' : 'Activate'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="px-gutter-md py-gutter-sm border-t border-outline-variant flex flex-wrap items-center justify-between gap-2 font-body text-body-sm text-muted tabular-nums">
              <span>
                Showing {(safePage - 1) * pageSize + 1}–
                {Math.min(safePage * pageSize, filtered.length)} of {filtered.length} matching
                scholars
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="px-3 py-1 rounded border border-outline-variant disabled:opacity-40"
                >
                  Previous
                </button>
                {Array.from({ length: totalPages }).map((_, idx) => {
                  const pNum = idx + 1;
                  return (
                    <button
                      key={pNum}
                      type="button"
                      onClick={() => setPage(pNum)}
                      className={`px-3 py-1 rounded border border-outline-variant ${
                        pNum === safePage
                          ? 'bg-deep-library-green text-on-deep-library-green'
                          : 'bg-surface-container-high'
                      }`}
                    >
                      {pNum}
                    </button>
                  );
                })}
                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className="px-3 py-1 rounded border border-outline-variant disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        ) : (
          <EmptyState
            title="No Scholars Match Your Filter"
            description="Adjust your search term or status filter to inspect student records."
            actionLabel="Clear Filters"
            onAction={() => {
              setSearch('');
              setStatusFilter('all');
            }}
          />
        )}
      </div>

      <Modal
        open={Boolean(selectedStudent)}
        onClose={() => setSelectedStudent(null)}
        title={selectedStudent ? `Scholar Record: ${selectedStudent.name}` : 'Scholar Record'}
        maxWidthClass="max-w-md"
      >
        {selectedStudent && (
          <div className="flex flex-col gap-gutter-md">
            <p className="font-body text-body-md text-ink-charcoal">
              ID: <span className="font-mono">{selectedStudent.id}</span> ·{' '}
              {selectedStudent.enrolledCount} Enrolled Courses · {selectedStudent.quizAverage}% Quiz
              Average · {selectedStudent.certificatesCount} Certificate(s) Earned.
            </p>
            <p className="font-body text-body-sm text-muted">
              Background: {selectedStudent.background}
            </p>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md text-deep-library-green">Study Track</span>
              <input
                type="text"
                value={editTrack}
                onChange={(e) => setEditTrack(e.target.value)}
                className="min-h-[40px] px-gutter-md rounded bg-surface-container-high border border-outline-variant font-body text-body-md"
              />
            </label>
            <div className="flex justify-end gap-gutter-sm pt-2">
              <button
                type="button"
                onClick={() => {
                  updateStudentRecord(selectedStudent.id, { track: editTrack });
                  setSelectedStudent(null);
                }}
                className="px-gutter-lg py-gutter-xs min-h-[40px] rounded bg-antique-brass-gold text-on-antique-brass-gold font-label text-label-lg"
              >
                Save Record
              </button>
              <button
                type="button"
                onClick={() => setSelectedStudent(null)}
                className="px-gutter-lg py-gutter-xs min-h-[40px] rounded bg-deep-library-green text-on-deep-library-green font-label text-label-lg"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </Modal>
    </AdminLayout>
  );
};
