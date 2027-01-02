import axios from 'axios';
import type { AuthResponse, AuthUser, LoginPayload, RegisterPayload, UserRole } from '../types/auth';
import { axiosInstance, extractApiErrorMessage } from './axiosInstance';

function buildScholarId(role: UserRole): string {
  const prefix = role === 'instructor' ? 'INS' : 'STU';
  const suffix = String(Math.floor(1000 + Math.random() * 9000));
  return `${prefix}-2026-${suffix}`;
}

function deriveNameFromEmail(email: string): string {
  const localPart = email.split('@')[0] ?? 'Scholar';
  return localPart
    .split(/[._-]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

function createPreviewSession(params: {
  fullName: string;
  email: string;
  role: UserRole;
  studyTrack?: string;
}): AuthResponse {
  const user: AuthUser = {
    id: crypto.randomUUID(),
    fullName: params.fullName,
    email: params.email,
    role: params.role,
    studyTrack: params.studyTrack,
    scholarId: buildScholarId(params.role),
  };

  return {
    user,
    token: `mm-preview-${btoa(`${params.email}:${params.role}`).replace(/=/g, '')}`,
    isPreviewSession: true,
  };
}

function shouldFallbackToPreview(error: unknown): boolean {
  if (!axios.isAxiosError(error)) return false;
  // Fall back only when the backend server is offline or the stub route is not mounted yet (404/501)
  return !error.response || error.response.status === 404 || error.response.status === 501;
}

/**
 * Authenticates an existing Mindmint scholar or instructor via `POST /api/auth/login`.
 * Falls back to a local preview session when the backend auth route is not yet mounted.
 */
export async function loginRequest(payload: LoginPayload): Promise<AuthResponse> {
  try {
    const { data } = await axiosInstance.post<AuthResponse>('/auth/login', payload);
    return data;
  } catch (error) {
    if (shouldFallbackToPreview(error)) {
      return createPreviewSession({
        fullName: deriveNameFromEmail(payload.email),
        email: payload.email,
        role: payload.role,
      });
    }
    throw new Error(extractApiErrorMessage(error, 'Unable to sign in. Please verify your credentials.'));
  }
}

/**
 * Registers a new Mindmint Student or Instructor account via `POST /api/auth/register`.
 * Falls back to a local preview session when the backend auth route is not yet mounted.
 */
export async function registerRequest(payload: RegisterPayload): Promise<AuthResponse> {
  try {
    const { data } = await axiosInstance.post<AuthResponse>('/auth/register', {
      fullName: payload.fullName,
      email: payload.email,
      password: payload.password,
      role: payload.role,
      studyTrack: payload.studyTrack || undefined,
    });
    return data;
  } catch (error) {
    if (shouldFallbackToPreview(error)) {
      return createPreviewSession({
        fullName: payload.fullName,
        email: payload.email,
        role: payload.role,
        studyTrack: payload.studyTrack || undefined,
      });
    }
    throw new Error(extractApiErrorMessage(error, 'Unable to create your library card. Please try again.'));
  }
}
