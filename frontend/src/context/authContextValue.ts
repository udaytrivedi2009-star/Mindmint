import { createContext } from 'react';
import type {
  AuthResponse,
  AuthUser,
  LoginPayload,
  RegisterPayload,
  UserRole,
} from '../types/auth';
import type { SessionStorageKind } from '../utils/tokenStorage';

export interface AuthContextValue {
  user: AuthUser | null;
  token: string | null;
  role: UserRole | null;
  storageKind: SessionStorageKind | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isPreviewSession: boolean;
  error: string | null;
  sessionNotice: string | null;
  login: (payload: LoginPayload) => Promise<AuthResponse>;
  register: (payload: RegisterPayload) => Promise<AuthResponse>;
  logout: (notice?: string) => void;
  clearError: () => void;
  clearSessionNotice: () => void;
  hasRole: (roles: UserRole | UserRole[]) => boolean;
}

export const AuthContext = createContext<AuthContextValue | null>(null);

