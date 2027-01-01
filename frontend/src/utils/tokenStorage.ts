import type { AuthResponse, AuthUser } from '../types/auth';

export const TOKEN_STORAGE_KEY = 'mindmint_auth_token';
export const USER_STORAGE_KEY = 'mindmint_auth_user';
export const UNAUTHORIZED_SESSION_EVENT = 'mindmint:auth:unauthorized';

export type SessionStorageKind = 'local' | 'session';

export interface StoredAuthSession {
  token: string | null;
  user: AuthUser | null;
  storageKind: SessionStorageKind | null;
}

function getStorageSafely(kind: SessionStorageKind): Storage | null {
  if (typeof window === 'undefined') return null;
  try {
    return kind === 'local' ? window.localStorage : window.sessionStorage;
  } catch {
    return null;
  }
}

/**
 * Decodes a JWT payload `exp` timestamp (in ms) when given a standard 3-segment JWT.
 * Returns `null` for non-JWT/preview tokens or malformed payloads.
 */
export function parseJwtExpiry(token: string): number | null {
  const parts = token.split('.');
  if (parts.length !== 3) return null;

  try {
    const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
    const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), '=');
    const decoded = JSON.parse(atob(padded)) as { exp?: unknown };
    return typeof decoded.exp === 'number' ? decoded.exp * 1000 : null;
  } catch {
    return null;
  }
}

/**
 * Returns `true` if the token is a real JWT whose `exp` claim is in the past.
 */
export function isTokenExpired(token: string): boolean {
  const expiresAt = parseJwtExpiry(token);
  if (expiresAt === null) return false;
  return Date.now() >= expiresAt;
}

/**
 * Reads the active Mindmint JWT/session token from localStorage or sessionStorage.
 * Automatically clears expired JWT sessions.
 */
export function getStoredToken(): string | null {
  const local = getStorageSafely('local');
  const session = getStorageSafely('session');

  const token = local?.getItem(TOKEN_STORAGE_KEY) ?? session?.getItem(TOKEN_STORAGE_KEY) ?? null;
  if (!token) return null;

  if (isTokenExpired(token)) {
    clearAuthSession();
    return null;
  }

  return token;
}

/**
 * Reads the persisted AuthUser profile from localStorage or sessionStorage.
 */
export function getStoredUser(): AuthUser | null {
  const local = getStorageSafely('local');
  const session = getStorageSafely('session');
  const rawUser = local?.getItem(USER_STORAGE_KEY) ?? session?.getItem(USER_STORAGE_KEY) ?? null;

  if (!rawUser) return null;

  try {
    return JSON.parse(rawUser) as AuthUser;
  } catch {
    clearAuthSession();
    return null;
  }
}

/**
 * Returns the current persisted token, user, and storage backend (`local` vs `session`).
 */
export function getStoredSession(): StoredAuthSession {
  const local = getStorageSafely('local');
  const session = getStorageSafely('session');

  const localToken = local?.getItem(TOKEN_STORAGE_KEY) ?? null;
  const sessionToken = session?.getItem(TOKEN_STORAGE_KEY) ?? null;
  const storageKind: SessionStorageKind | null = localToken
    ? 'local'
    : sessionToken
      ? 'session'
      : null;

  const token = getStoredToken();
  const user = token ? getStoredUser() : null;

  if (!token || !user) {
    return { token: null, user: null, storageKind: null };
  }

  return { token, user, storageKind };
}

/**
 * Persists token and user profile to `localStorage` (when `rememberMe` is true)
 * or `sessionStorage` (when `rememberMe` is false), clearing the opposite store.
 */
export function saveAuthSession(response: AuthResponse, rememberMe: boolean): void {
  const target = getStorageSafely(rememberMe ? 'local' : 'session');
  const other = getStorageSafely(rememberMe ? 'session' : 'local');

  other?.removeItem(TOKEN_STORAGE_KEY);
  other?.removeItem(USER_STORAGE_KEY);

  target?.setItem(TOKEN_STORAGE_KEY, response.token);
  target?.setItem(USER_STORAGE_KEY, JSON.stringify(response.user));
}

/**
 * Updates the stored user record in whichever storage backend currently holds the session.
 */
export function updateStoredUser(user: AuthUser): void {
  const local = getStorageSafely('local');
  const session = getStorageSafely('session');

  if (local?.getItem(TOKEN_STORAGE_KEY)) {
    local.setItem(USER_STORAGE_KEY, JSON.stringify(user));
    return;
  }
  if (session?.getItem(TOKEN_STORAGE_KEY)) {
    session.setItem(USER_STORAGE_KEY, JSON.stringify(user));
  }
}

/**
 * Removes all persisted Mindmint auth tokens and user data from browser storage.
 */
export function clearAuthSession(): void {
  const local = getStorageSafely('local');
  const session = getStorageSafely('session');

  local?.removeItem(TOKEN_STORAGE_KEY);
  local?.removeItem(USER_STORAGE_KEY);
  session?.removeItem(TOKEN_STORAGE_KEY);
  session?.removeItem(USER_STORAGE_KEY);
}

/**
 * Dispatches an in-tab notification when a token expires or an API returns 401.
 */
export function emitUnauthorizedEvent(reason: string): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent(UNAUTHORIZED_SESSION_EVENT, { detail: { reason } }));
}

/**
 * Returns a masked preview of the stored token safe for UI diagnostics.
 */
export function getMaskedTokenPreview(token: string | null): string {
  if (!token) return 'None';
  if (token.length <= 16) return `${token.slice(0, 6)}••••`;
  return `${token.slice(0, 10)}••••${token.slice(-6)}`;
}

