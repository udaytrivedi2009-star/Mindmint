import { useContext } from 'react';
import { AuthContext, type AuthContextValue } from '../context/authContextValue';

/**
 * Accesses Mindmint's AuthContext (`user`, `token`, `role`, `login`, `register`, `logout`, `hasRole`).
 */
export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider.');
  }
  return context;
}

