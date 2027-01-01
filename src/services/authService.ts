const SUPABASE_URL = 'https://uiwnrkqmezgevqshkmej.supabase.co';
const SUPABASE_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVpd25ya3FtZXpnZXZxc2hrbWVqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTg0NzEwMTQsImV4cCI6MjExNDA0NzAxNH0.TzSpzpX1FfrvgIAK0AU911rVQpUZ8-KSqsqZOF5QN2c';

const AUTH_STORAGE_KEY = 'mcd_supabase_auth';
const LOCKOUT_STORAGE_KEY = 'mcd_admin_login_guard';

// Recommended Admin Session Policy Constants
export const INACTIVITY_TIMEOUT_MS = 30 * 60 * 1000; // 30 minutes
export const MAX_SESSION_LIFETIME_MS = 12 * 60 * 60 * 1000; // 12 hours
export const REMEMBER_ME_LIFETIME_MS = 7 * 24 * 60 * 60 * 1000; // 7 days
export const MAX_FAILED_ATTEMPTS = 5;
export const LOCKOUT_DURATION_MS = 15 * 60 * 1000; // 15 minutes

export interface AuthSession {
  access_token: string;
  refresh_token: string;
  expires_at: number; // Unix seconds (JWT expiry; configure 900s / 15m in Supabase Dashboard)
  session_started_at: number; // Epoch ms
  last_activity_at: number; // Epoch ms
  remember_me: boolean;
  user: {
    id: string;
    email?: string;
  };
}

interface LoginGuardState {
  failedAttempts: number;
  lockedUntil: number | null;
}

interface TokenResponse {
  access_token?: string;
  refresh_token?: string;
  expires_in?: number;
  expires_at?: number;
  user?: {
    id: string;
    email?: string;
  };
  error_description?: string;
  msg?: string;
  error_code?: string;
}

function getLoginGuard(): LoginGuardState {
  if (typeof window === 'undefined') return { failedAttempts: 0, lockedUntil: null };
  try {
    const raw = window.localStorage.getItem(LOCKOUT_STORAGE_KEY);
    if (!raw) return { failedAttempts: 0, lockedUntil: null };
    const parsed = JSON.parse(raw) as Partial<LoginGuardState>;
    const lockedUntil = typeof parsed.lockedUntil === 'number' ? parsed.lockedUntil : null;
    if (lockedUntil && Date.now() >= lockedUntil) {
      // Lockout window elapsed — reset cleanly
      window.localStorage.removeItem(LOCKOUT_STORAGE_KEY);
      return { failedAttempts: 0, lockedUntil: null };
    }
    return {
      failedAttempts: typeof parsed.failedAttempts === 'number' ? parsed.failedAttempts : 0,
      lockedUntil,
    };
  } catch {
    return { failedAttempts: 0, lockedUntil: null };
  }
}

function saveLoginGuard(state: LoginGuardState) {
  if (typeof window === 'undefined') return;
  try {
    if (state.failedAttempts === 0 && !state.lockedUntil) {
      window.localStorage.removeItem(LOCKOUT_STORAGE_KEY);
    } else {
      window.localStorage.setItem(LOCKOUT_STORAGE_KEY, JSON.stringify(state));
    }
  } catch {
    // Ignore storage errors
  }
}

export function getLockoutRemainingMs(): number {
  const guard = getLoginGuard();
  if (!guard.lockedUntil) return 0;
  return Math.max(0, guard.lockedUntil - Date.now());
}

export function getFailedAttempts(): number {
  return getLoginGuard().failedAttempts;
}

function recordFailedAttempt(): { attempts: number; remainingAttempts: number; lockedUntil: number | null } {
  const current = getLoginGuard();
  const attempts = current.failedAttempts + 1;
  if (attempts >= MAX_FAILED_ATTEMPTS) {
    const lockedUntil = Date.now() + LOCKOUT_DURATION_MS;
    saveLoginGuard({ failedAttempts: attempts, lockedUntil });
    return { attempts, remainingAttempts: 0, lockedUntil };
  }
  saveLoginGuard({ failedAttempts: attempts, lockedUntil: null });
  return { attempts, remainingAttempts: MAX_FAILED_ATTEMPTS - attempts, lockedUntil: null };
}

function clearFailedAttempts() {
  saveLoginGuard({ failedAttempts: 0, lockedUntil: null });
}

function saveSession(session: AuthSession | null) {
  if (typeof window === 'undefined') return;
  try {
    // Clear both storages first to prevent stale duplicates when toggling Remember Me
    window.sessionStorage.removeItem(AUTH_STORAGE_KEY);
    window.localStorage.removeItem(AUTH_STORAGE_KEY);
    if (session) {
      const store = session.remember_me ? window.localStorage : window.sessionStorage;
      store.setItem(AUTH_STORAGE_KEY, JSON.stringify(session));
    }
  } catch {
    // Ignore storage errors
  }
}

function readRawSession(): AuthSession | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw =
      window.sessionStorage.getItem(AUTH_STORAGE_KEY) ??
      window.localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<AuthSession>;
    if (
      !parsed.access_token ||
      !parsed.refresh_token ||
      !parsed.user?.id ||
      typeof parsed.session_started_at !== 'number' ||
      typeof parsed.last_activity_at !== 'number'
    ) {
      // Clear legacy sessions created before inactivity/lifetime tracking was enabled
      saveSession(null);
      return null;
    }
    return {
      access_token: parsed.access_token,
      refresh_token: parsed.refresh_token,
      expires_at: parsed.expires_at ?? 0,
      session_started_at: parsed.session_started_at,
      last_activity_at: parsed.last_activity_at,
      remember_me: Boolean(parsed.remember_me),
      user: parsed.user,
    };
  } catch {
    return null;
  }
}

export type SessionCheckReason = 'ok' | 'missing' | 'inactive' | 'expired_lifetime';

export function checkSessionValidity(): { valid: boolean; reason: SessionCheckReason; session: AuthSession | null } {
  const session = readRawSession();
  if (!session) return { valid: false, reason: 'missing', session: null };

  const now = Date.now();
  const maxLifetime = session.remember_me ? REMEMBER_ME_LIFETIME_MS : MAX_SESSION_LIFETIME_MS;

  if (now - session.session_started_at >= maxLifetime) {
    saveSession(null);
    return { valid: false, reason: 'expired_lifetime', session: null };
  }

  if (now - session.last_activity_at >= INACTIVITY_TIMEOUT_MS) {
    saveSession(null);
    return { valid: false, reason: 'inactive', session: null };
  }

  return { valid: true, reason: 'ok', session };
}

export function getStoredAuthSession(): AuthSession | null {
  const result = checkSessionValidity();
  return result.valid ? result.session : null;
}

export function touchSessionActivity(): void {
  const session = readRawSession();
  if (!session) return;
  const now = Date.now();
  // Throttle storage writes to at most once every 10 seconds
  if (now - session.last_activity_at < 10_000) return;
  session.last_activity_at = now;
  saveSession(session);
}

export async function signInWithPassword(
  email: string,
  password: string,
  rememberMe = false
): Promise<{ ok: boolean; session?: AuthSession; error?: string; lockedUntil?: number | null }> {
  const remainingLockMs = getLockoutRemainingMs();
  if (remainingLockMs > 0) {
    const mins = Math.ceil(remainingLockMs / 60000);
    return {
      ok: false,
      error: `Account temporarily locked due to too many failed attempts. Try again in ${mins} min.`,
      lockedUntil: Date.now() + remainingLockMs,
    };
  }

  try {
    const res = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=password`, {
      method: 'POST',
      headers: {
        apikey: SUPABASE_ANON_KEY,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: email.trim().toLowerCase(),
        password,
      }),
    });

    const data = (await res.json().catch(() => ({}))) as TokenResponse;

    if (!res.ok || !data.access_token || !data.refresh_token || !data.user) {
      const code = data.error_code || '';
      const rawMsg = data.error_description || data.msg || '';
      if (code === 'email_not_confirmed' || /not confirmed/i.test(rawMsg)) {
        return {
          ok: false,
          error:
            'Your email is not confirmed yet. Please click the verification link sent to your inbox, then sign in.',
        };
      }

      const fail = recordFailedAttempt();
      if (fail.lockedUntil) {
        return {
          ok: false,
          error: `Too many failed login attempts (${MAX_FAILED_ATTEMPTS}). Login is locked for 15 minutes.`,
          lockedUntil: fail.lockedUntil,
        };
      }

      return {
        ok: false,
        error: `Invalid email or password. ${fail.remainingAttempts} attempt${
          fail.remainingAttempts === 1 ? '' : 's'
        } remaining before 15-min lockout.`,
      };
    }

    clearFailedAttempts();
    const now = Date.now();
    const session: AuthSession = {
      access_token: data.access_token,
      refresh_token: data.refresh_token,
      expires_at: data.expires_at ?? Math.floor(now / 1000) + (data.expires_in ?? 900),
      session_started_at: now,
      last_activity_at: now,
      remember_me: rememberMe,
      user: data.user,
    };
    saveSession(session);
    return { ok: true, session };
  } catch {
    return { ok: false, error: 'Network error while signing in. Please try again.' };
  }
}

export async function getValidAccessToken(): Promise<string | null> {
  const check = checkSessionValidity();
  if (!check.valid || !check.session) return null;
  const session = check.session;

  const nowSec = Math.floor(Date.now() / 1000);
  if (session.expires_at > nowSec + 60) {
    return session.access_token;
  }

  // Attempt refresh while keeping original session_started_at & remember_me
  try {
    const res = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=refresh_token`, {
      method: 'POST',
      headers: {
        apikey: SUPABASE_ANON_KEY,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ refresh_token: session.refresh_token }),
    });
    const data = (await res.json().catch(() => ({}))) as TokenResponse;
    if (!res.ok || !data.access_token || !data.refresh_token || !data.user) {
      saveSession(null);
      return null;
    }
    const refreshed: AuthSession = {
      access_token: data.access_token,
      refresh_token: data.refresh_token,
      expires_at: data.expires_at ?? nowSec + (data.expires_in ?? 900),
      session_started_at: session.session_started_at,
      last_activity_at: Date.now(),
      remember_me: session.remember_me,
      user: data.user,
    };
    saveSession(refreshed);
    return refreshed.access_token;
  } catch {
    return null;
  }
}

export async function sendPasswordReset(email: string): Promise<{ ok: boolean; message: string }> {
  if (!email.trim()) {
    return { ok: false, message: 'Enter your admin email address first.' };
  }
  try {
    const res = await fetch(`${SUPABASE_URL}/auth/v1/recover`, {
      method: 'POST',
      headers: {
        apikey: SUPABASE_ANON_KEY,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email: email.trim().toLowerCase() }),
    });
    if (!res.ok) {
      return { ok: false, message: 'Could not send reset email right now. Please try again.' };
    }
    return {
      ok: true,
      message: 'Password reset link sent. Please check your email inbox.',
    };
  } catch {
    return { ok: false, message: 'Network error. Please try again.' };
  }
}

export async function signOut(): Promise<void> {
  const session = readRawSession();
  saveSession(null);
  if (!session) return;
  try {
    await fetch(`${SUPABASE_URL}/auth/v1/logout`, {
      method: 'POST',
      headers: {
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${session.access_token}`,
      },
    });
  } catch {
    // Ignore logout network errors after clearing local session
  }
}

export async function getAuthHeaders(): Promise<Record<string, string>> {
  const token = await getValidAccessToken();
  return {
    apikey: SUPABASE_ANON_KEY,
    Authorization: `Bearer ${token ?? SUPABASE_ANON_KEY}`,
    'Content-Type': 'application/json',
  };
}
