import { api } from '@/lib/api';
import type { User } from '@/types';

export const loginUser = (email: string, password: string) =>
  api<{ token: string; user: User }>('/api/auth/login', 'POST', { email, password });

export const registerUser = (name: string, email: string, password: string) =>
  api('/api/auth/register', 'POST', { name, email, password });
