const SUPABASE_URL = 'https://uiwnrkqmezgevqshkmej.supabase.co';
const SUPABASE_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVpd25ya3FtZXpnZXZxc2hrbWVqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTg0NzEwMTQsImV4cCI6MjExNDA0NzAxNH0.TzSpzpX1FfrvgIAK0AU911rVQpUZ8-KSqsqZOF5QN2c';

const AUTH_STORAGE_KEY = 'mcd_supabase_auth';

export interface AuthSession {
  access_token: string;
  refresh_token: string;
  expires_at: number;
  user: {
    id: string;
    email?: string;
  };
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

function saveSession(session: AuthSession | null) {
  if (typeof window === 'undefined') return;
  try {
    if (session) {
      window.sessionStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(session));
    } else {
      window.sessionStorage.removeItem(AUTH_STORAGE_KEY);
    }
  } catch {
    // Ignore storage errors
  }
}

export function getStoredAuthSession(): AuthSession | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.sessionStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<AuthSession>;
    if (!parsed.access_token || !parsed.refresh_token || !parsed.user?.id) return null;
    return {
      access_token: parsed.access_token,
      refresh_token: parsed.refresh_token,
      expires_at: parsed.expires_at ?? 0,
      user: parsed.user,
    };
  } catch {
    return null;
  }
}

export async function signInWithPassword(
  email: string,
  password: string
): Promise<{ ok: boolean; session?: AuthSession; error?: string }> {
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
      return {
        ok: false,
        error: rawMsg || 'Invalid email or password. Please try again.',
      };
    }

    const session: AuthSession = {
      access_token: data.access_token,
      refresh_token: data.refresh_token,
      expires_at: data.expires_at ?? Math.floor(Date.now() / 1000) + (data.expires_in ?? 3600),
      user: data.user,
    };
    saveSession(session);
    return { ok: true, session };
  } catch {
    return { ok: false, error: 'Network error while signing in. Please try again.' };
  }
}

export async function getValidAccessToken(): Promise<string | null> {
  const session = getStoredAuthSession();
  if (!session) return null;

  const nowSec = Math.floor(Date.now() / 1000);
  if (session.expires_at > nowSec + 60) {
    return session.access_token;
  }

  // Attempt refresh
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
      expires_at: data.expires_at ?? nowSec + (data.expires_in ?? 3600),
      user: data.user,
    };
    saveSession(refreshed);
    return refreshed.access_token;
  } catch {
    return session.access_token;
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
  const session = getStoredAuthSession();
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
