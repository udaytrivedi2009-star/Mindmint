import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { loginRequest, registerRequest } from '../api/authApi';
import type { AuthResponse, AuthUser, LoginPayload, RegisterPayload } from '../types/auth';
import {
  clearAuthSession,
  getStoredSession,
  saveAuthSession,
  type SessionStorageKind,
  updateStoredUser,
} from '../utils/tokenStorage';

export interface AuthState {
  user: AuthUser | null;
  token: string | null;
  storageKind: SessionStorageKind | null;
  isPreviewSession: boolean;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  sessionNotice: string | null;
}

const initialStored = getStoredSession();

const initialState: AuthState = {
  user: initialStored.user,
  token: initialStored.token,
  storageKind: initialStored.storageKind,
  isPreviewSession: Boolean(initialStored.token?.startsWith('mm-preview-')),
  status: 'idle',
  error: null,
  sessionNotice: null,
};

export const loginUser = createAsyncThunk<
  AuthResponse & { storageKind: SessionStorageKind },
  LoginPayload,
  { rejectValue: string }
>('auth/loginUser', async (payload, { rejectWithValue }) => {
  try {
    const response = await loginRequest(payload);
    saveAuthSession(response, payload.rememberMe);
    return {
      ...response,
      storageKind: payload.rememberMe ? 'local' : 'session',
    };
  } catch (error) {
    return rejectWithValue(error instanceof Error ? error.message : 'Sign in failed.');
  }
});

export const registerUser = createAsyncThunk<
  AuthResponse & { storageKind: SessionStorageKind },
  RegisterPayload,
  { rejectValue: string }
>('auth/registerUser', async (payload, { rejectWithValue }) => {
  try {
    const response = await registerRequest(payload);
    saveAuthSession(response, true);
    return {
      ...response,
      storageKind: 'local',
    };
  } catch (error) {
    return rejectWithValue(
      error instanceof Error ? error.message : 'Registration failed.',
    );
  }
});

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout(state, action: PayloadAction<string | undefined>) {
      state.user = null;
      state.token = null;
      state.storageKind = null;
      state.isPreviewSession = false;
      state.status = 'idle';
      state.error = null;
      state.sessionNotice = action.payload ?? null;
      clearAuthSession();
    },
    expireSession(state, action: PayloadAction<string>) {
      state.user = null;
      state.token = null;
      state.storageKind = null;
      state.isPreviewSession = false;
      state.status = 'idle';
      state.error = null;
      state.sessionNotice = action.payload;
      clearAuthSession();
    },
    syncSessionFromStorage(state) {
      const next = getStoredSession();
      state.user = next.user;
      state.token = next.token;
      state.storageKind = next.storageKind;
      state.isPreviewSession = Boolean(next.token?.startsWith('mm-preview-'));
      if (!next.token) {
        state.status = 'idle';
      }
    },
    clearAuthError(state) {
      state.error = null;
      if (state.status === 'failed') {
        state.status = 'idle';
      }
    },
    clearSessionNotice(state) {
      state.sessionNotice = null;
    },
    setAuthUser(state, action: PayloadAction<AuthUser>) {
      state.user = action.payload;
      updateStoredUser(action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.status = 'loading';
        state.error = null;
        state.sessionNotice = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.storageKind = action.payload.storageKind;
        state.isPreviewSession = Boolean(action.payload.isPreviewSession);
        state.error = null;
        state.sessionNotice = null;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload ?? 'Unable to sign in.';
      })
      .addCase(registerUser.pending, (state) => {
        state.status = 'loading';
        state.error = null;
        state.sessionNotice = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.storageKind = action.payload.storageKind;
        state.isPreviewSession = Boolean(action.payload.isPreviewSession);
        state.error = null;
        state.sessionNotice = null;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload ?? 'Unable to create your library card.';
      });
  },
});

export const {
  logout,
  expireSession,
  syncSessionFromStorage,
  clearAuthError,
  clearSessionNotice,
  setAuthUser,
} = authSlice.actions;
export default authSlice.reducer;
