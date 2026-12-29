'use client';

import { useState } from 'react';
import { useI18n } from '@/context/Locale/LocaleProvider';

export default function PasswordField({ name, minLength, autoComplete = 'current-password', className = '' }:
  { name: string; minLength?: number; autoComplete?: string; className?: string }) {
  const [show, setShow] = useState(false);
  const { t } = useI18n();
  return (
    <div className="input-group-custom">
      <input type={show ? 'text' : 'password'} name={name} required minLength={minLength}
        autoComplete={autoComplete} className={`form-control ${className}`} placeholder="••••••••" />
      <i className="fa-solid fa-lock" aria-hidden="true" />
      <button type="button" className="qg-eye" onClick={() => setShow(!show)}
        aria-label={t(show ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور')} aria-pressed={show}>
        <i className={`fa-regular ${show ? 'fa-eye-slash' : 'fa-eye'}`} aria-hidden="true" />
      </button>
    </div>
  );
}
