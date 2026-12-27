'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import ActiveLink from './ActiveLink';
import LocaleLink from './LocaleLink';
import LanguageSwitcher from './LanguageSwitcher';
import { useAuth } from '../context/AuthContext';
import { useI18n } from '../context/LocaleContext';

const LINKS = [
  ['/', 'الرئيسية'], ['/paths', 'المسارات'], ['/courses', 'الكورسات'],
  ['/prompt', 'توليد برومبت'], ['/verify', 'الشهادات'], ['/contact', 'تواصل معنا'],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user, signOut } = useAuth();
  const { t } = useI18n();
  const pathname = usePathname();

  useEffect(() => { setOpen(false); }, [pathname]);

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
              {user ? (
                <>
                  <span className="qg-user">
                    <span className="qg-avatar" aria-hidden="true">{user.name.trim().charAt(0).toUpperCase()}</span>
                    {user.name}
                  </span>
                  <button type="button" className="qg-ghost" onClick={signOut}>{t('خروج')}</button>
                </>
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
