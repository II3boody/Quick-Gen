import type { User } from '@/types';

export const homeFor = (user: User) => (user.role === 'admin' ? '/admin' : '/dashboard');

// Where to go after sign-in: a safe in-site `?next=` the role may open, else the role's home.
export function afterLogin(user: User, next: string | null) {
  if (!next || !/^\/(?![\/\\])/.test(next) || next.includes('\\')) return homeFor(user);
  if (/^\/admin(\/|$|\?)/.test(next) && user.role !== 'admin') return homeFor(user);
  if (/^\/(sign-in|sign-up|forgot-password|auth)(\/|$|\?)/.test(next)) return homeFor(user);
  return next;
}
