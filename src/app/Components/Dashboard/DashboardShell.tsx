'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import ActiveLink from '@/app/Components/Shared/ActiveLink';
import LocaleLink from '@/app/Components/Shared/LocaleLink';
import LanguageSwitcher from '@/app/Components/LanguageSwitcher/LanguageSwitcher';
import useAuth from '@/context/Auth/useAuth';
import { stripLocalePrefix, useLocale } from '@/context/Locale/LocaleProvider';
import { api } from '@/lib/api';

type Item = [href: string, icon: string, ar: string, en: string];
const ADMIN: Item[] = [
  ['/admin', 'gauge-high', 'نظرة عامة', 'Overview'], ['/admin/users', 'users', 'الطلاب', 'Students'],
  ['/admin/tracks', 'route', 'المسارات', 'Paths'], ['/admin/courses', 'book-open', 'الكورسات', 'Courses'],
  ['/admin/lessons', 'circle-play', 'الدروس', 'Lessons'], ['/admin/messages', 'envelope', 'الرسائل', 'Messages'],
  ['/admin/certificates', 'certificate', 'الشهادات', 'Certificates'],
];
const STUDENT: Item[] = [
  ['/dashboard', 'house', 'لوحتي', 'My dashboard'], ['/courses', 'book-open', 'تصفّح الكورسات', 'Browse courses'],
  ['/paths', 'route', 'المسارات', 'Paths'], ['/prompt', 'wand-magic-sparkles', 'مولّد البرومبت', 'Prompt generator'],
  ['/verify', 'certificate', 'التحقق من شهادة', 'Verify certificate'],
];

export default function DashboardShell({ children }: { children: ReactNode }) {
  const { user, signOut } = useAuth();
  const { locale } = useLocale();
  const L = (ar: string, en: string) => (locale === 'ar' ? ar : en);
  const path = stripLocalePrefix(usePathname());
  const admin = user?.role === 'admin';
  const items = admin ? ADMIN : STUDENT;
  const current = items.find(([href]) => href === path);
  const [open, setOpen] = useState(false);
  const [unread, setUnread] = useState(0);

  useEffect(() => {
    setOpen(false);
    if (admin) api<{ unreadMessages?: number }>('/api/admin/notifications').then((d) => setUnread(d.unreadMessages ?? 0)).catch(() => setUnread(0));
  }, [path, admin]);

  return (
    <div className={`shell${open ? ' is-open' : ''}`}>
      <aside className="shell-side">
        <LocaleLink href="/" className="shell-brand" dir="ltr">
          <img src="/assets/imgs/div.logo-icon.svg" alt="" /> Quick Gen
        </LocaleLink>
        <nav>
          {items.map(([href, icon, ar, en]) => (
            <ActiveLink key={href} href={href} end className="shell-link">
              <i className={`fa-solid fa-${icon}`} aria-hidden="true" />{L(ar, en)}
              {href === '/admin/messages' && unread > 0 && <b>{unread}</b>}
            </ActiveLink>
          ))}
        </nav>
        <div className="shell-me">
          <span className="shell-avatar" aria-hidden="true">{user?.name.trim().charAt(0).toUpperCase()}</span>
          <div><strong>{user?.name}</strong><small>{admin ? L('مدير المنصة', 'Administrator') : L('طالب', 'Student')}</small></div>
          <button type="button" onClick={signOut} title={L('تسجيل الخروج', 'Sign out')} aria-label={L('تسجيل الخروج', 'Sign out')}>
            <i className="fa-solid fa-right-from-bracket" aria-hidden="true" />
          </button>
        </div>
      </aside>
      <button type="button" className="shell-shade" onClick={() => setOpen(false)} aria-label={L('إغلاق', 'Close')} />
      <div className="shell-body">
        <header className="shell-top">
          <button type="button" className="shell-burger" onClick={() => setOpen(true)} aria-label={L('القائمة', 'Menu')}>
            <i className="fa-solid fa-bars" aria-hidden="true" />
          </button>
          <span>{current && L(current[2], current[3])}</span>
          <LocaleLink href="/">{L('عرض الموقع', 'View site')}</LocaleLink>
          <LanguageSwitcher />
        </header>
        <main className="shell-main">{children}</main>
      </div>
    </div>
  );
}
