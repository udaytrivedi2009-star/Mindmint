import React, { useState } from 'react';
import { AdminLayout } from '../../layouts/AdminLayout';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { useMindmint } from '../../context/MindmintContext';

export const AnnouncementsPage: React.FC = () => {
  const { announcements, courses, publishAnnouncement, deleteAnnouncement, notify } = useMindmint();
  const [title, setTitle] = useState('');
  const [audience, setAudience] = useState('All Enrolled Students');
  const [message, setMessage] = useState('');

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !message.trim()) {
      notify('Please provide both a title and notice message.', 'error');
      return;
    }
    publishAnnouncement(title.trim(), audience, message.trim());
    setTitle('');
    setMessage('');
  };

  return (
    <AdminLayout title="Announcements & Library Notices">
      <div className="p-gutter-lg lg:p-gutter-xl max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
        <section className="lg:col-span-5 bg-surface-container border border-antique-brass-gold rounded-lg p-gutter-lg flex flex-col gap-gutter-md h-fit">
          <h2 className="font-headline text-headline-sm text-deep-library-green border-b border-outline-variant pb-gutter-xs">
            Compose Announcement
          </h2>
          <form onSubmit={handlePublish} className="flex flex-col gap-gutter-md">
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md text-deep-library-green">Title</span>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Winter Examination Schedule"
                className="min-h-[44px] px-gutter-md rounded bg-surface-container-high border border-outline-variant"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md text-deep-library-green">Audience</span>
              <select
                value={audience}
                onChange={(e) => setAudience(e.target.value)}
                className="min-h-[44px] px-gutter-md rounded bg-surface-container-high border border-outline-variant"
              >
                <option value="All Enrolled Students">All Enrolled Students</option>
                {courses.map((c) => (
                  <option key={c.id} value={c.title}>
                    {c.title}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md text-deep-library-green">Message</span>
              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="p-gutter-md rounded bg-surface-container-high border border-outline-variant"
                placeholder="Write clear academic notice..."
              />
            </label>
            <button
              type="submit"
              className="w-full min-h-[44px] rounded bg-antique-brass-gold text-on-antique-brass-gold font-label text-label-lg hover:opacity-90"
            >
              Publish Notice
            </button>
          </form>
        </section>

        <section className="lg:col-span-7 flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-sm text-deep-library-green">
            Notice History ({announcements.length})
          </h2>
          {announcements.map((ann) => (
            <article
              key={ann.id}
              className="bg-surface-container border border-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <StatusBadge variant="success">{ann.status}</StatusBadge>
                <span className="font-body text-body-sm text-muted">
                  {ann.publishedAt} · {ann.audience}
                </span>
              </div>
              <h3 className="font-headline text-headline-sm text-deep-library-green mt-1">
                {ann.title}
              </h3>
              <p className="font-body text-body-md text-ink-charcoal">{ann.message}</p>
              <div className="flex items-center justify-between pt-1">
                <span className="font-body text-body-sm text-muted">
                  Published by {ann.author}
                </span>
                <button
                  type="button"
                  onClick={() => deleteAnnouncement(ann.id)}
                  className="font-label text-label-sm text-muted-burgundy hover:underline"
                >
                  Remove Notice
                </button>
              </div>
            </article>
          ))}
        </section>
      </div>
    </AdminLayout>
  );
};
