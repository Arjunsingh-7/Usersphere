'use client';

import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { getProfile } from '@/lib/api';

type User = { id: string; email: string; name: string } | null;

type AuthContextType = {
  user: User;
  loading: boolean;
  setUser: (u: User) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User>(null);
  const [loading, setLoading] = useState(true);

  const logout = useCallback(() => {
    localStorage.removeItem('token');
    setUser(null);
    window.location.href = '/';
  }, []);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      setLoading(false);
      return;
    }
    getProfile().then(({ data, error }) => {
      if (data?.user) {
        const u = data.user as { id?: string; _id?: string; email: string; name: string };
        setUser({ id: u.id ?? u._id ?? '', email: u.email, name: u.name });
      } else logout();
      setLoading(false);
    });
  }, [logout]);

  return (
    <AuthContext.Provider value={{ user, loading, setUser, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
