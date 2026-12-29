'use client';

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { useI18n } from '@/context/Locale/LocaleProvider';

type ToastKind = 'info' | 'success' | 'error' | 'warning';
interface ToastAction { label: string; onClick: () => void }
interface ToastEntry { id: number; message: string; kind: ToastKind; action?: ToastAction }
type Notify = (message: string, kind?: ToastKind, action?: ToastAction) => void;

const ToastContext = createContext<Notify | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const { t } = useI18n();
  const [toasts, setToasts] = useState<ToastEntry[]>([]);
  const nextId = useRef(0);
  const timers = useRef(new Map<number, number>());

  const dismiss = useCallback((id: number) => {
    const timer = timers.current.get(id);
    if (timer !== undefined) window.clearTimeout(timer);
    timers.current.delete(id);
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }, []);

  const notify = useCallback<Notify>((message, kind = 'info', action) => {
    const id = ++nextId.current;
    setToasts((current) => [...current, { id, message, kind, action }]);
    timers.current.set(id, window.setTimeout(() => dismiss(id), action ? 10000 : 5000));
  }, [dismiss]);

  useEffect(() => () => {
    timers.current.forEach((timer) => window.clearTimeout(timer));
    timers.current.clear();
  }, []);

  return (
    <ToastContext.Provider value={notify}>
      {children}
      <div className="toast-stack" aria-live="polite" aria-atomic="false">
        {toasts.map((toast) => (
          <div className={`app-toast app-toast--${toast.kind}`} key={toast.id} role={toast.kind === 'error' ? 'alert' : 'status'}>
            <span className="app-toast__message">{toast.message}</span>
            {toast.action && (
              <button className="app-toast__action" onClick={() => { toast.action?.onClick(); dismiss(toast.id); }}>
                {toast.action.label}
              </button>
            )}
            <button className="app-toast__close" aria-label={t('إغلاق')} onClick={() => dismiss(toast.id)}>×</button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const notify = useContext(ToastContext);
  if (!notify) throw new Error('useToast must be used inside ToastProvider');
  return notify;
}
