import React from 'react';
import { Modal } from './Modal';

interface ConfirmationDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  destructive?: boolean;
}

export const ConfirmationDialog: React.FC<ConfirmationDialogProps> = ({
  open,
  onClose,
  onConfirm,
  title,
  description,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  destructive = false,
}) => (
  <Modal open={open} onClose={onClose} title={title} maxWidthClass="max-w-md">
    <p className="font-body text-body-md text-ink-charcoal">{description}</p>
    <div className="flex justify-end gap-gutter-sm pt-gutter-sm">
      <button
        type="button"
        onClick={onClose}
        className="px-gutter-md py-gutter-xs min-h-[40px] rounded border border-outline-variant text-deep-library-green font-label text-label-lg hover:bg-surface-container-low transition-colors"
      >
        {cancelLabel}
      </button>
      <button
        type="button"
        onClick={() => {
          onConfirm();
          onClose();
        }}
        className={`px-gutter-lg py-gutter-xs min-h-[40px] rounded font-label text-label-lg hover:opacity-90 transition-opacity ${
          destructive
            ? 'bg-muted-burgundy text-on-muted-burgundy'
            : 'bg-antique-brass-gold text-on-antique-brass-gold border border-espresso-brown/30'
        }`}
      >
        {confirmLabel}
      </button>
    </div>
  </Modal>
);
