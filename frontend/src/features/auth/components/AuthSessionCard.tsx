import { KeyRound, ShieldCheck, Wifi } from 'lucide-react';
import { API_BASE_URL } from '../../../api/axiosInstance';
import { Badge } from '../../../components/ui/Badge';
import { useAuth } from '../../../hooks/useAuth';
import { getMaskedTokenPreview } from '../../../utils/tokenStorage';

/**
 * Displays active Mindmint AuthContext, token storage backend, masked JWT preview,
 * and Axios Authorization header status on authenticated portal views.
 */
export function AuthSessionCard() {
  const { user, token, storageKind, isPreviewSession } = useAuth();

  if (!user || !token) return null;

  return (
    <div className="rounded-lg border border-parchment-border bg-warm-parchment/70 p-4 space-y-3 text-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="font-serif text-lg font-semibold text-deep-library-green">
            {user.fullName}
          </span>
          <p className="text-xs text-ink-charcoal-muted">
            {user.email}
            {user.studyTrack ? ` · ${user.studyTrack}` : ''}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant={user.role === 'instructor' ? 'burgundy' : 'green'}>
            {user.role === 'instructor' ? 'Instructor' : 'Student'}
          </Badge>
          <Badge variant="outline" mono>
            {user.scholarId}
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-2 border-t border-parchment-border/80 pt-3 text-xs sm:grid-cols-3">
        <div className="flex items-center gap-2 text-ink-charcoal-muted">
          <KeyRound className="h-3.5 w-3.5 shrink-0 text-antique-brass-gold-hover" aria-hidden="true" />
          <div className="min-w-0">
            <span className="block text-[10px] uppercase tracking-wider text-ink-charcoal-subtle">
              Token Storage
            </span>
            <span className="font-mono font-medium text-ink-charcoal">
              {storageKind === 'local' ? 'localStorage' : 'sessionStorage'}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 text-ink-charcoal-muted">
          <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-deep-library-green" aria-hidden="true" />
          <div className="min-w-0">
            <span className="block text-[10px] uppercase tracking-wider text-ink-charcoal-subtle">
              Bearer Token
            </span>
            <span className="font-mono font-medium text-ink-charcoal truncate block">
              {getMaskedTokenPreview(token)}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 text-ink-charcoal-muted">
          <Wifi className="h-3.5 w-3.5 shrink-0 text-espresso-brown" aria-hidden="true" />
          <div className="min-w-0">
            <span className="block text-[10px] uppercase tracking-wider text-ink-charcoal-subtle">
              Axios Base URL
            </span>
            <span className="font-mono font-medium text-ink-charcoal truncate block">
              {isPreviewSession ? 'Preview Fallback' : API_BASE_URL}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

