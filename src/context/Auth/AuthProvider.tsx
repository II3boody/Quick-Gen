'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { AuthContext, type Auth } from './AuthContext';
import { clearSession, readSession, saveSession } from '@/lib/auth-storage';
import { loginUser, registerUser } from '@/services/auth';
import type { User } from '@/types';

export default function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const sync = () => { setUser(readSession()); setReady(true); };
    sync();
    window.addEventListener('storage', sync); // sign in/out from another tab
    return () => window.removeEventListener('storage', sync);
  }, []);

  const signIn: Auth['signIn'] = async (email, password, remember) => {
    try {
      const { token, user } = await loginUser(email, password);
      saveSession(token, user, remember);
      setUser(user);
      return null;
    } catch (e) { return (e as Error).message; }
  };

  const signUp: Auth['signUp'] = async (name, email, password) => {
    try { await registerUser(name, email, password); return null; }
    catch (e) { return (e as Error).message; }
  };

  // Full navigation, so a route guard cannot bounce us to sign-in mid sign-out.
  const signOut = () => {
    clearSession();
    location.assign(/^\/en(\/|$)/.test(location.pathname) ? '/en' : '/');
  };

  return <AuthContext.Provider value={{ ready, user, signIn, signUp, signOut }}>{children}</AuthContext.Provider>;
}
