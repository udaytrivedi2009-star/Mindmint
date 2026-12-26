import React from 'react';
import { Award } from 'lucide-react';
import { CertificateRecord } from '../../types/mindmint';

interface CertificatePreviewProps {
  certificate: CertificateRecord;
  compact?: boolean;
}

export const CertificatePreview: React.FC<CertificatePreviewProps> = ({
  certificate,
  compact = false,
}) => {
  return (
    <div className="bg-warm-parchment border-4 border-antique-brass-gold rounded-lg p-gutter-md md:p-gutter-lg shadow-md">
      <div
        className={`border-2 border-antique-brass-gold/60 rounded ${
          compact ? 'p-gutter-lg' : 'p-gutter-xl'
        } text-center flex flex-col items-center gap-gutter-md bg-surface-container`}
      >
        <div className="flex items-center justify-between w-full">
          <span className="px-2 py-0.5 rounded-sm bg-surface-container-low border border-outline-variant font-mono text-mono-sm text-muted">
            DEMO CREDENTIAL
          </span>
          <span
            className={`px-2 py-0.5 rounded-sm font-label text-label-sm ${
              certificate.status === 'Verified'
                ? 'bg-deep-library-green text-on-deep-library-green'
                : certificate.status === 'Revoked'
                  ? 'bg-muted-burgundy text-on-muted-burgundy'
                  : 'bg-antique-brass-gold/30 text-espresso-brown'
            }`}
          >
            {certificate.status}
          </span>
        </div>

        <img
          src="/assets/stitch-8e060cc22b.jpg"
          alt="Mindmint Seal"
          className="w-14 h-14 rounded object-cover border border-antique-brass-gold"
        />
        <span className="font-label text-label-md text-muted uppercase tracking-widest">
          Certificate of Academic Completion
        </span>
        <h3 className="font-display text-headline-lg text-deep-library-green">
          {certificate.courseTitle}
        </h3>
        <p className="font-body text-body-lg text-ink-charcoal italic max-w-xl">
          Presented to{' '}
          <strong className="font-headline not-italic text-deep-library-green">
            {certificate.studentName}
          </strong>{' '}
          for completing all required chapters and passing the final examination with{' '}
          <span className="font-semibold text-ink-charcoal not-italic">
            {certificate.gradeLabel}
          </span>
          .
        </p>

        <div className="w-11 h-11 rounded-full bg-antique-brass-gold border-2 border-espresso-brown/40 flex items-center justify-center text-on-antique-brass-gold shadow-sm">
          <Award className="w-5 h-5" />
        </div>

        <div className="flex flex-wrap items-center justify-center gap-gutter-lg pt-gutter-xs font-mono text-mono-sm text-muted border-t border-outline-variant w-full">
          <span>Issued: {certificate.issuedDate}</span>
          <span>ID: {certificate.id}</span>
          <span>Scholar ID: {certificate.studentId}</span>
        </div>
      </div>
    </div>
  );
};
