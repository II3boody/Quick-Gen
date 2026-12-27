'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { api } from '../lib/api';
import type { User } from '../types';

interface Auth {
  ready: boolean;
  user: User | null;
  signIn: (email: string, password: string) => Promise<string | null>;
  signUp: (name: string, email: string, password: string) => Promise<string | null>;
  signOut: () => void;
}

const AuthContext = createContext<Auth | null>(null);
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const saved = sessionStorage.getItem('qg:session');
    if (saved) setUser(JSON.parse(saved) as User);
    setReady(true);
  }, []);

  const signUp: Auth['signUp'] = async (name, email, password) => {
    try { await api('/api/auth/register', 'POST', { name, email, password }); return null; }
    catch (e) { return (e as Error).message; }
  };

  const signIn: Auth['signIn'] = async (email, password) => {
    try {
      const { token, user } = await api<{ token: string; user: User }>('/api/auth/login', 'POST', { email, password });
      sessionStorage.setItem('qg:token', token);
      sessionStorage.setItem('qg:session', JSON.stringify(user));
      setUser(user);
      return null;
    } catch (e) { return (e as Error).message; }
  };

  const signOut = () => {
    sessionStorage.clear();
    setUser(null);
  };

  return <AuthContext.Provider value={{ ready, user, signIn, signUp, signOut }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const auth = useContext(AuthContext);
  if (!auth) throw new Error('useAuth must be used inside AuthProvider');
  return auth;
}
