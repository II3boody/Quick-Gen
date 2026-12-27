import { useRouter } from 'next/navigation';
import { useEffect, type ReactNode } from 'react';
import { useAuth } from '../context/AuthContext';
import { localizePath, useLocale } from '../context/LocaleContext';

export default function AdminRoute({ children }: { children: ReactNode }) {
  const { user, ready } = useAuth();
  const router = useRouter();
  const { locale } = useLocale();

  useEffect(() => {
    if (ready && !user) router.replace(localizePath('/sign-in', locale));
    else if (ready && user?.role !== 'admin') router.replace(localizePath('/', locale));
  }, [locale, ready, router, user]);

  return ready && user?.role === 'admin' ? children : null;
}
