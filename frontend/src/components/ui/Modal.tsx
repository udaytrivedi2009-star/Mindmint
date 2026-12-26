import React, { useEffect } from 'react';
import { X } from 'lucide-react';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  maxWidthClass?: string;
}

export const Modal: React.FC<ModalProps> = ({
  open,
  onClose,
  title,
  children,
  maxWidthClass = 'max-w-lg',
}) => {
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="mindmint-modal-title"
      className="fixed inset-0 z-50 bg-ink-charcoal/70 backdrop-blur-[1px] flex items-center justify-center p-gutter-md"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`animate-surface-enter bg-warm-parchment text-ink-charcoal border-2 border-antique-brass-gold rounded-lg w-full ${maxWidthClass} max-h-[90vh] overflow-y-auto p-gutter-lg sm:p-gutter-xl shadow-lg flex flex-col gap-gutter-md`}
      >
        <div className="flex items-start justify-between gap-gutter-md border-b border-outline-variant pb-gutter-sm">
          <h2 id="mindmint-modal-title" className="font-headline text-headline-md text-deep-library-green">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="inline-flex items-center justify-center w-9 h-9 rounded border border-outline-variant bg-surface-container text-ink-charcoal hover:border-antique-brass-gold shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
};
