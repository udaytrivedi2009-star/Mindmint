import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { loginRequest, registerRequest } from '../api/authApi';
import { TOKEN_STORAGE_KEY, USER_STORAGE_KEY } from '../api/client';
import type { AuthResponse, AuthUser, LoginPayload, RegisterPayload } from '../types/auth';

export interface AuthState {
  user: AuthUser | null;
  token: string | null;
  isPreviewSession: boolean;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}

function loadStoredSession(): Pick<AuthState, 'user' | 'token'> {
  const token = localStorage.getItem(TOKEN_STORAGE_KEY) ?? sessionStorage.getItem(TOKEN_STORAGE_KEY);
  const rawUser = localStorage.getItem(USER_STORAGE_KEY) ?? sessionStorage.getItem(USER_STORAGE_KEY);

  if (!token || !rawUser) {
    return { user: null, token: null };
  }

  try {
    return { user: JSON.parse(rawUser) as AuthUser, token };
  } catch {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    localStorage.removeItem(USER_STORAGE_KEY);
    sessionStorage.removeItem(TOKEN_STORAGE_KEY);
    sessionStorage.removeItem(USER_STORAGE_KEY);
    return { user: null, token: null };
  }
}

function persistSession(response: AuthResponse, rememberMe: boolean): void {
  const targetStorage = rememberMe ? localStorage : sessionStorage;
  const otherStorage = rememberMe ? sessionStorage : localStorage;

  otherStorage.removeItem(TOKEN_STORAGE_KEY);
  otherStorage.removeItem(USER_STORAGE_KEY);

  targetStorage.setItem(TOKEN_STORAGE_KEY, response.token);
  targetStorage.setItem(USER_STORAGE_KEY, JSON.stringify(response.user));
}

function clearPersistedSession(): void {
  localStorage.removeItem(TOKEN_STORAGE_KEY);
  localStorage.removeItem(USER_STORAGE_KEY);
  sessionStorage.removeItem(TOKEN_STORAGE_KEY);
  sessionStorage.removeItem(USER_STORAGE_KEY);
}

const stored = loadStoredSession();

const initialState: AuthState = {
  user: stored.user,
  token: stored.token,
  isPreviewSession: false,
  status: 'idle',
  error: null,
};

export const loginUser = createAsyncThunk<AuthResponse, LoginPayload, { rejectValue: string }>(
  'auth/loginUser',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await loginRequest(payload);
      persistSession(response, payload.rememberMe);
      return response;
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Sign in failed.');
    }
  },
);

export const registerUser = createAsyncThunk<AuthResponse, RegisterPayload, { rejectValue: string }>(
  'auth/registerUser',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await registerRequest(payload);
      persistSession(response, true);
      return response;
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Registration failed.');
    }
  },
);

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout(state) {
      state.user = null;
      state.token = null;
      state.isPreviewSession = false;
      state.status = 'idle';
      state.error = null;
      clearPersistedSession();
    },
    clearAuthError(state) {
      state.error = null;
      if (state.status === 'failed') {
        state.status = 'idle';
      }
    },
    setAuthUser(state, action: PayloadAction<AuthUser>) {
      state.user = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.isPreviewSession = Boolean(action.payload.isPreviewSession);
        state.error = null;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload ?? 'Unable to sign in.';
      })
      .addCase(registerUser.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.isPreviewSession = Boolean(action.payload.isPreviewSession);
        state.error = null;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload ?? 'Unable to create your library card.';
      });
  },
});

export const { logout, clearAuthError, setAuthUser } = authSlice.actions;
export default authSlice.reducer;

