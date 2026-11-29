import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { usersApi } from '../api/services';

/**
 * Context API: comparte la sesión (usuario autenticado y EPS seleccionada)
 * con cualquier componente sin pasar props manualmente (prop drilling).
 */
const AuthContext = createContext(null);
const STORAGE_KEY = 'saludcentral.session';

const readSession = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || { user: null, eps: null };
  } catch {
    return { user: null, eps: null };
  }
};

export function AuthProvider({ children }) {
  const [session, setSession] = useState(readSession);

  // Persistir la sesión cada vez que cambie
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    } catch {
      /* almacenamiento no disponible: la sesión vive solo en memoria */
    }
  }, [session]);

  /** Ingreso de demostración: busca al usuario por número de documento. */
  const login = useCallback(async (documentNumber) => {
    const user = await usersApi.getByDocument(documentNumber);
    if (user.active === false) {
      throw { status: 403, message: 'Tu usuario está inactivo. Comunícate con el administrador.' };
    }
    setSession({ user, eps: null });
    return user;
  }, []);

  const register = useCallback(async (data) => {
    const user = await usersApi.create(data);
    setSession({ user, eps: null });
    return user;
  }, []);

  const selectEps = useCallback((eps) => setSession((s) => ({ ...s, eps })), []);

  const logout = useCallback(() => setSession({ user: null, eps: null }), []);

  const value = useMemo(
    () => ({ user: session.user, eps: session.eps, login, register, selectEps, logout }),
    [session, login, register, selectEps, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

/** Hook personalizado que encapsula useContext(AuthContext). */
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth debe usarse dentro de <AuthProvider>');
  return ctx;
}
