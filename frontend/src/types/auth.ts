export type UserRole = 'student' | 'instructor';

export interface AuthUser {
  id: string;
  fullName: string;
  email: string;
  role: UserRole;
  studyTrack?: string;
  scholarId: string;
}

export interface LoginPayload {
  email: string;
  password: string;
  role: UserRole;
  rememberMe: boolean;
}

export interface RegisterPayload {
  fullName: string;
  studyTrack?: string;
  email: string;
  role: UserRole;
  password: string;
  confirmPassword: string;
  acceptTerms: boolean;
}

export interface AuthResponse {
  user: AuthUser;
  token: string;
  isPreviewSession?: boolean;
}

export type FieldErrors<T extends string> = Partial<Record<T, string>>;

