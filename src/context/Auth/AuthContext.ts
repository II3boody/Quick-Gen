import { createContext } from 'react';
import type { User } from '@/types';

export interface Auth {
  ready: boolean;
  user: User | null;
  signIn: (email: string, password: string, remember?: boolean) => Promise<string | null>;
  signUp: (name: string, email: string, password: string) => Promise<string | null>;
  signOut: () => void;
}

export const AuthContext = createContext<Auth | null>(null);
