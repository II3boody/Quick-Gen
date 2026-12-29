'use client';

import { useEffect, useRef, useState } from 'react';
import { api } from '@/lib/api';
import { usePathname } from 'next/navigation';
import ActiveLink from '@/app/Components/Shared/ActiveLink';
import LocaleLink from '@/app/Components/Shared/LocaleLink';
import LanguageSwitcher from '@/app/Components/LanguageSwitcher/LanguageSwitcher';
import useAuth from '@/context/Auth/useAuth';
import { useI18n } from '@/context/Locale/LocaleProvider';

const LINKS = [
  ['/', 'الرئيسية'], ['/paths', 'المسارات'], ['/courses', 'الكورسات'],
  ['/prompt', 'توليد برومبت'], ['/verify', 'الشهادات'], ['/contact', 'تواصل معنا'],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const [alerts, setAlerts] = useState(0);
  const userRef = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const { user, ready, signOut } = useAuth();
  const { t } = useI18n();
  const pathname = usePathname();

  useEffect(() => { setOpen(false); setUserOpen(false); }, [pathname]);

  useEffect(() => {
    if (!user) { setAlerts(0); return; }
    const endpoint = user.role === 'admin' ? '/api/admin/notifications' : '/api/me/notifications';
    api<Record<string, number>>(endpoint)
      .then((d) => setAlerts(d.unreadMessages ?? d.pendingLessons ?? 0))
      .catch(() => setAlerts(0));
  }, [user, pathname]);

  useEffect(() => {
    if (!userOpen) return;
    const onDoc = (e: MouseEvent) => { if (!userRef.current?.contains(e.target as Node)) setUserOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setUserOpen(false); };
    document.addEventListener('mousedown', onDoc);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('mousedown', onDoc); document.removeEventListener('keydown', onKey); };
  }, [userOpen]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    const wide = window.matchMedia('(min-width: 1100px)');
    const onWide = () => { if (wide.matches) setOpen(false); };
    window.addEventListener('keydown', onKey);
    wide.addEventListener('change', onWide);
    return () => {
      window.removeEventListener('keydown', onKey);
      wide.removeEventListener('change', onWide);
    };
  }, [open]);

  return (
    <>
      <header className={`qg-nav${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}>
        <div className="qg-bar">
          <LocaleLink href="/" className="qg-brand" dir="ltr">
            <img src="/assets/imgs/div.logo-icon.svg" alt="" className="qg-mark" />
            <span>Quick Gen</span>
          </LocaleLink>

          <button type="button" className="qg-toggle" onClick={() => setOpen(!open)}
            aria-expanded={open} aria-controls="qg-menu" aria-label={t('القائمة')}>
            <i className={`fa-solid ${open ? 'fa-xmark' : 'fa-bars'}`} aria-hidden="true" />
          </button>

          <nav id="qg-menu" className="qg-menu">
            <ul className="qg-links">
              {LINKS.map(([to, label]) => (
                <li key={to}>
                  <ActiveLink href={to} end={to === '/'} onClick={() => setOpen(false)}>{t(label)}</ActiveLink>
                </li>
              ))}
            </ul>
            <div className="qg-actions">
              {!ready ? null : user ? (
                <div className="qg-user-wrap" ref={userRef}>
                  <button type="button" className="qg-user" onClick={() => setUserOpen(!userOpen)}
                    aria-expanded={userOpen} aria-haspopup="menu">
                    <span className="qg-avatar" aria-hidden="true">{user.name.trim().charAt(0).toUpperCase()}</span>
                    <span className="qg-user-name">{user.name}</span>
                    {alerts > 0 && <span className="qg-badge" aria-label={String(alerts)}>{alerts > 99 ? '99+' : alerts}</span>}
                    <i className={`fa-solid fa-chevron-down qg-chev${userOpen ? ' is-open' : ''}`} aria-hidden="true" />
                  </button>
                  {userOpen && (
                    <div className="qg-dropdown" role="menu">
                      <div className="qg-drop-head">
                        <span className="qg-avatar" aria-hidden="true">{user.name.trim().charAt(0).toUpperCase()}</span>
                        <span className="qg-drop-id"><strong>{user.name}</strong><small dir="ltr">{user.email}</small></span>
                      </div>
                      {user.role === 'admin' ? (
                        <>
                          <LocaleLink href="/admin" className="qg-drop-item" onClick={() => setUserOpen(false)}>
                            <i className="fa-solid fa-gauge" aria-hidden="true" />{t('لوحة التحكم')}
                          </LocaleLink>
                          <LocaleLink href="/admin/messages" className="qg-drop-item" onClick={() => setUserOpen(false)}>
                            <i className="fa-solid fa-bell" aria-hidden="true" />{t('رسائل جديدة')}
                            {alerts > 0 && <span className="qg-badge">{alerts > 99 ? '99+' : alerts}</span>}
                          </LocaleLink>
                        </>
                      ) : (
                        <>
<LocaleLink href="/dashboard" className="qg-drop-item" onClick={() => setUserOpen(false)}><i className="fa-solid fa-gauge" aria-hidden="true" />{t('لوحة التحكم')}</LocaleLink>
<LocaleLink href="/dashboard#courses" className="qg-drop-item" onClick={() => setUserOpen(false)}>
                          <i className="fa-solid fa-graduation-cap" aria-hidden="true" />{t('دوراتي')}
                          {alerts > 0 && <span className="qg-badge" title={t('دروس لسه ما كملتهاش')}>{alerts > 99 ? '99+' : alerts}</span>}
                        </LocaleLink>
</>
                      )}
                      <button type="button" className="qg-drop-item qg-drop-logout"
                        onClick={() => { setUserOpen(false); signOut(); }}>
                        <i className="fa-solid fa-right-from-bracket" aria-hidden="true" />{t('تسجيل الخروج')}
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <>
                  <LocaleLink href="/sign-in" className="qg-ghost">{t('تسجيل الدخول')}</LocaleLink>
                  <LocaleLink href="/sign-up" className="qg-cta">{t('ابدأ التعلم')}</LocaleLink>
                </>
              )}
            </div>
          </nav>

          <div className="qg-lang-slot"><LanguageSwitcher /></div>
        </div>
      </header>
      <div className="qg-spacer" />
    </>
  );
}
