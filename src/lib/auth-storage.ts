import type { User } from '@/types';

const TOKEN = 'qg:token';
const USER = 'qg:session';

// "Remember me" keeps the session in localStorage; otherwise it ends with the tab.
const stores = () => [sessionStorage, localStorage];

export function saveSession(token: string, user: User, remember = false) {
  clearSession();
  const store = remember ? localStorage : sessionStorage;
  store.setItem(TOKEN, token);
  store.setItem(USER, JSON.stringify(user));
}

export function clearSession() {
  stores().forEach((s) => { s.removeItem(TOKEN); s.removeItem(USER); });
}

export const getToken = () => stores().map((s) => s.getItem(TOKEN)).find(Boolean) ?? null;

function expired(token: string) {
  try {
    const { exp } = JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
    return typeof exp === 'number' && exp * 1000 <= Date.now();
  } catch { return false; } // not a JWT: the API decides
}

export function readSession(): User | null {
  const token = getToken();
  const raw = stores().map((s) => s.getItem(USER)).find(Boolean);
  if (!token || !raw || expired(token)) { clearSession(); return null; }
  try { return JSON.parse(raw) as User; } catch { clearSession(); return null; }
}
