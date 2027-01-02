import axios, { AxiosError, type InternalAxiosRequestConfig } from 'axios';
import {
  clearAuthSession,
  emitUnauthorizedEvent,
  getStoredToken,
} from '../utils/tokenStorage';

export const API_BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000/api';

type UnauthorizedHandler = (reason: string) => void;

const unauthorizedListeners = new Set<UnauthorizedHandler>();

/**
 * Registers a callback invoked whenever the Axios instance detects an expired JWT
 * or receives a `401 Unauthorized` response on a protected endpoint.
 */
export function subscribeUnauthorized(listener: UnauthorizedHandler): () => void {
  unauthorizedListeners.add(listener);
  return () => {
    unauthorizedListeners.delete(listener);
  };
}

function notifyUnauthorized(reason: string): void {
  clearAuthSession();
  emitUnauthorizedEvent(reason);
  for (const listener of unauthorizedListeners) {
    listener(reason);
  }
}

function isPublicAuthEndpoint(url?: string): boolean {
  if (!url) return false;
  return url.includes('/auth/login') || url.includes('/auth/register');
}

/**
 * Extracts a clean user-facing error message from an Axios error or unknown exception.
 */
export function extractApiErrorMessage(error: unknown, fallback: string): string {
  if (axios.isAxiosError(error)) {
    const data = error.response?.data as
      | { message?: string; error?: string; details?: string }
      | undefined;
    if (data?.message) return data.message;
    if (data?.error) return data.error;
    if (data?.details) return data.details;
    if (error.code === 'ECONNABORTED') {
      return 'Request timed out while contacting the Mindmint library server.';
    }
  }
  if (error instanceof Error && error.message) return error.message;
  return fallback;
}

/**
 * Shared Axios instance configured for Mindmint's `/api` backend:
 * - Attaches `Authorization: Bearer <token>` on every request when a valid token exists
 * - Automatically clears stale credentials and notifies AuthContext on `401 Unauthorized`
 */
export const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

axiosInstance.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = getStoredToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error: unknown) => Promise.reject(error),
);

axiosInstance.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    const status = error.response?.status;
    const requestUrl = error.config?.url;

    if (status === 401 && !isPublicAuthEndpoint(requestUrl)) {
      notifyUnauthorized('Your library session expired or is no longer valid. Please sign in again.');
    }

    return Promise.reject(error);
  },
);

