'use client';

import { useEffect, type ReactNode } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import useAuth from '@/context/Auth/useAuth';
import { localizePath, stripLocalePrefix, useLocale } from '@/context/Locale/LocaleProvider';
import { afterLogin, homeFor } from '@/lib/redirect';
import type { User } from '@/types';

// `redirect` returns where to send the visitor, or null when the page is allowed.
function Guard({ redirect, children }: { redirect: (user: User | null, path: string) => string | null; children: ReactNode }) {
  const { user, ready } = useAuth();
  const { locale } = useLocale();
  const router = useRouter();
  const path = stripLocalePrefix(usePathname());
  const target = ready ? redirect(user, path) : null;

  useEffect(() => {
    if (target) router.replace(localizePath(target, locale));
  }, [target, locale, router]);

  if (!ready || target) return <div className="qg-loading" role="status" aria-label="Loading" />;
  return <>{children}</>;
}

const toSignIn = (path: string) => `/sign-in?next=${encodeURIComponent(path)}`;

export const GuestGuard = ({ children }: { children: ReactNode }) => (
  <Guard redirect={(u) => u && afterLogin(u, new URLSearchParams(location.search).get('next'))}>{children}</Guard>
);
export const StudentGuard = ({ children }: { children: ReactNode }) => (
  <Guard redirect={(u, p) => (!u ? toSignIn(p) : u.role === 'student' ? null : homeFor(u))}>{children}</Guard>
);
export const AdminGuard = ({ children }: { children: ReactNode }) => (
  <Guard redirect={(u, p) => (!u ? toSignIn(p) : u.role === 'admin' ? null : homeFor(u))}>{children}</Guard>
);
