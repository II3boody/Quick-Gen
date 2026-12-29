'use client';

import { useEffect, type ReactNode } from 'react';
import { useI18n } from '@/context/Locale/LocaleProvider';

interface Props {
  title: string;
  children: ReactNode;
}

export default function Page({ title, children }: Props) {
  const { t } = useI18n();

  useEffect(() => {
    document.title = t(title);
    window.scrollTo(0, 0);
  }, [t, title]);

  return (
    <div className="app-page">
      {children}
    </div>
  );
}
