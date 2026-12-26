import React from 'react';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import { useMindmint } from '../../context/MindmintContext';

export const ToastContainer: React.FC = () => {
  const { toasts, dismissToast } = useMindmint();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-[calc(100%-2rem)] no-print"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          role="status"
          className={`flex items-start justify-between gap-gutter-sm p-gutter-md rounded-lg border shadow-lg ${
            toast.tone === 'error'
              ? 'bg-muted-burgundy text-on-muted-burgundy border-antique-brass-gold'
              : toast.tone === 'info'
                ? 'bg-espresso-brown text-on-espresso-brown border-antique-brass-gold/70'
                : 'bg-deep-library-green text-on-deep-library-green border-antique-brass-gold'
          }`}
        >
          <div className="flex items-start gap-2">
            {toast.tone === 'error' ? (
              <AlertCircle className="w-4 h-4 mt-0.5 shrink-0 text-antique-brass-gold" />
            ) : toast.tone === 'info' ? (
              <Info className="w-4 h-4 mt-0.5 shrink-0 text-antique-brass-gold" />
            ) : (
              <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-antique-brass-gold" />
            )}
            <span className="font-body text-body-sm">{toast.message}</span>
          </div>
          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            aria-label="Dismiss notification"
            className="text-warm-parchment/80 hover:text-warm-parchment shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
};
