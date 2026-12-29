import { clearSession, getToken } from '@/lib/auth-storage';
export const BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000';

export async function api<T>(endpoint: string, method = 'GET', body?: unknown, signal?: AbortSignal): Promise<T> {
  const token = getToken();
  const locale = /^\/en(?:\/|$)/.test(location.pathname) ? 'en' : 'ar';
  const res = await fetch(`${BASE_URL}${endpoint}`, {
    method, signal,
    headers: {
      'Accept-Language': locale,
      ...(!(body instanceof FormData) && { 'Content-Type': 'application/json' }),
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: body === undefined || body instanceof FormData ? (body as FormData | undefined) : JSON.stringify(body),
  });
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    if (res.status === 401 && token) {
      clearSession();
      const prefix = locale === 'en' ? '/en' : '';
      const next = location.pathname.replace(/^\/en(?=\/|$)/, '') || '/';
      location.assign(`${prefix}/sign-in?next=${encodeURIComponent(next)}`);
    }
    throw new Error(data?.message ?? (locale === 'en' ? 'The request could not be completed.' : 'تعذر تنفيذ الطلب.'));
  }
  return data as T;
}

export const get = <T,>(endpoint: string, signal?: AbortSignal) => api<T>(endpoint, 'GET', undefined, signal);

export function assetUrl(path?: string) {
  if (!path) return '/assets/imgs/div.logo-icon.svg';
  return new URL(path, BASE_URL).href;
}
