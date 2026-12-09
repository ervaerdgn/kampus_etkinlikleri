import React, { createContext, useContext, useEffect, useState } from 'react';
import { isAxiosError } from 'axios';
import * as authService from '../api/auth-service';
import type { User } from '../types/user';

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true); // sayfa açılırken token kontrol ediliyor

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      setLoading(false);
      return;
    }
    authService
      .getCurrentUser()
      .then(setUser)
      .catch((err) => {
        // Sadece 401'de token'ı sil (süresi dolmuş). Backend kapalıysa silme.
        if (isAxiosError(err) && err.response?.status === 401) {
          localStorage.removeItem('token');
        }
      })
      .finally(() => setLoading(false));
  }, []);

  async function login(email: string, password: string) {
    const { token, user } = await authService.login({ email, password });
    localStorage.setItem('token', token);
    setUser(user);
  }

  function logout() {
    localStorage.removeItem('token');
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (value === null) throw new Error('Provider yok');
  return value;
} 