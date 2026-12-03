const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';

const TOKEN_KEY = 'assdi_token';
const TOKEN_EXP_KEY = 'assdi_token_exp';
const USER_KEY = 'assdi_user';

const DEFAULT_SESSION_TTL_MS = 2 * 60 * 60 * 1000; // 2 hours (sessionStorage)
const DEFAULT_REMEMBER_TTL_MS = 8 * 60 * 60 * 1000; // 8 hours (localStorage)

function parseJwtExpiryMs(token: string): number | null {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
    const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), '=');
    const payload = JSON.parse(atob(padded));
    return typeof payload?.exp === 'number' ? payload.exp * 1000 : null;
  } catch {
    return null;
  }
}

function redirectToLogin() {
  if (typeof window === 'undefined') return;
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  if (path !== '/' && path !== '/login' && path !== '/offline') {
    window.location.replace('/login');
  }
}

export class ApiClient {
  public static isTokenExpired(token: string | null, explicitExpMs?: number | null): boolean {
    if (!token || !token.trim()) return true;
    const now = Date.now();
    const jwtExp = parseJwtExpiryMs(token);
    if (jwtExp !== null && now >= jwtExp) return true;
    if (typeof explicitExpMs === 'number' && Number.isFinite(explicitExpMs) && now >= explicitExpMs) {
      return true;
    }
    return false;
  }

  public static getToken(): string | null {
    if (typeof window === 'undefined') return null;

    const sessionToken = sessionStorage.getItem(TOKEN_KEY);
    if (sessionToken) {
      const rawExp = sessionStorage.getItem(TOKEN_EXP_KEY);
      const expMs = rawExp ? Number(rawExp) : null;
      if (!this.isTokenExpired(sessionToken, expMs)) {
        return sessionToken;
      }
    }

    const localToken = localStorage.getItem(TOKEN_KEY);
    if (localToken) {
      const rawExp = localStorage.getItem(TOKEN_EXP_KEY);
      const expMs = rawExp ? Number(rawExp) : null;
      if (!this.isTokenExpired(localToken, expMs)) {
        return localToken;
      }
    }

    if (sessionToken || localToken) {
      this.clearToken();
    }
    return null;
  }

  public static isSessionValid(): boolean {
    return Boolean(this.getToken());
  }

  public static setToken(token: string, rememberMe: boolean = false, ttlMs?: number) {
    if (typeof window === 'undefined') return;
    this.clearToken();

    const jwtExp = parseJwtExpiryMs(token);
    const expMs =
      jwtExp ?? Date.now() + (ttlMs ?? (rememberMe ? DEFAULT_REMEMBER_TTL_MS : DEFAULT_SESSION_TTL_MS));
    const storage = rememberMe ? localStorage : sessionStorage;
    storage.setItem(TOKEN_KEY, token);
    storage.setItem(TOKEN_EXP_KEY, String(expMs));
  }

  public static clearToken() {
    if (typeof window === 'undefined') return;
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(TOKEN_EXP_KEY);
    localStorage.removeItem(USER_KEY);
    sessionStorage.removeItem(TOKEN_KEY);
    sessionStorage.removeItem(TOKEN_EXP_KEY);
    sessionStorage.removeItem(USER_KEY);
  }

  public static async request<T = any>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const isAuthLogin = endpoint.startsWith('/auth/login');
    const token = this.getToken();

    if (!isAuthLogin && !token) {
      this.clearToken();
      redirectToLogin();
      throw new Error('Session expired. Redirecting to login.');
    }

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...(options.headers as Record<string, string>),
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(`${API_BASE}${endpoint}`, {
      ...options,
      headers,
    });

    if (response.status === 401 && !isAuthLogin) {
      this.clearToken();
      redirectToLogin();
      throw new Error('Session expired. Redirecting to login.');
    }

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      throw new Error(data.message || data.error?.message || 'Something went wrong');
    }

    return data;
  }
}
