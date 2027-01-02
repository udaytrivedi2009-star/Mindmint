import { useCallback, useEffect, useMemo, type ReactNode } from 'react';
import { subscribeUnauthorized } from '../api/axiosInstance';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import {
  clearAuthError,
  clearSessionNotice as clearSessionNoticeAction,
  expireSession,
  loginUser,
  logout as logoutAction,
  registerUser,
  syncSessionFromStorage,
} from '../store/authSlice';
import type { AuthResponse, LoginPayload, RegisterPayload, UserRole } from '../types/auth';
import { TOKEN_STORAGE_KEY, USER_STORAGE_KEY } from '../utils/tokenStorage';
import { AuthContext, type AuthContextValue } from './authContextValue';

export interface AuthProviderProps {
  children: ReactNode;
}

/**
 * Provides Mindmint authentication state, JWT token storage synchronization,
 * role helpers, and automatic 401 session expiration handling across the app.
 */
export function AuthProvider({ children }: AuthProviderProps) {
  const dispatch = useAppDispatch();
  const { user, token, storageKind, isPreviewSession, status, error, sessionNotice } =
    useAppSelector((state) => state.auth);

  // Sync Redux/AuthContext when Axios detects an expired JWT or 401 Unauthorized response
  useEffect(() => {
    const unsubscribe = subscribeUnauthorized((reason) => {
      dispatch(expireSession(reason));
    });
    return unsubscribe;
  }, [dispatch]);

  // Synchronize auth state across browser tabs when localStorage changes
  useEffect(() => {
    const handleStorageChange = (event: StorageEvent) => {
      if (event.key === TOKEN_STORAGE_KEY || event.key === USER_STORAGE_KEY || event.key === null) {
        dispatch(syncSessionFromStorage());
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [dispatch]);

  const login = useCallback(
    async (payload: LoginPayload): Promise<AuthResponse> => {
      return dispatch(loginUser(payload)).unwrap();
    },
    [dispatch],
  );

  const register = useCallback(
    async (payload: RegisterPayload): Promise<AuthResponse> => {
      return dispatch(registerUser(payload)).unwrap();
    },
    [dispatch],
  );

  const logout = useCallback(
    (notice?: string) => {
      dispatch(logoutAction(notice));
    },
    [dispatch],
  );

  const clearError = useCallback(() => {
    dispatch(clearAuthError());
  }, [dispatch]);

  const clearSessionNotice = useCallback(() => {
    dispatch(clearSessionNoticeAction());
  }, [dispatch]);

  const hasRole = useCallback(
    (roles: UserRole | UserRole[]) => {
      if (!user) return false;
      return Array.isArray(roles) ? roles.includes(user.role) : user.role === roles;
    },
    [user],
  );

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      token,
      role: user?.role ?? null,
      storageKind,
      isAuthenticated: Boolean(user && token),
      isLoading: status === 'loading',
      isPreviewSession,
      error,
      sessionNotice,
      login,
      register,
      logout,
      clearError,
      clearSessionNotice,
      hasRole,
    }),
    [
      user,
      token,
      storageKind,
      status,
      isPreviewSession,
      error,
      sessionNotice,
      login,
      register,
      logout,
      clearError,
      clearSessionNotice,
      hasRole,
    ],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

