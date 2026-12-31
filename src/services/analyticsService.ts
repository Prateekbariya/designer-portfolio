import { hasAnalyticsConsent } from './consentService';
import { getAuthHeaders } from './authService';

const SUPABASE_URL = 'https://uiwnrkqmezgevqshkmej.supabase.co';
const SUPABASE_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVpd25ya3FtZXpnZXZxc2hrbWVqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTg0NzEwMTQsImV4cCI6MjExNDA0NzAxNH0.TzSpzpX1FfrvgIAK0AU911rVQpUZ8-KSqsqZOF5QN2c';

const headers: Record<string, string> = {
  apikey: SUPABASE_ANON_KEY,
  Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
  'Content-Type': 'application/json',
};

export interface VisitorSession {
  id: string;
  started_at: string;
  last_seen_at: string;
  duration_seconds: number;
  device: string | null;
  browser: string | null;
  os: string | null;
  screen_size: string | null;
  referrer: string | null;
  landing_path: string | null;
  sections_viewed: string[];
  user_agent: string | null;
  ip_address?: string | null;
}

export interface VisitorEvent {
  id: string;
  session_id: string;
  event_type: string;
  label: string | null;
  created_at: string;
}

function detectDevice(ua: string): string {
  if (/tablet|ipad|playbook|silk/i.test(ua)) return 'Tablet';
  if (/mobile|iphone|ipod|android.*mobile|windows phone/i.test(ua)) return 'Mobile';
  return 'Desktop';
}

function detectBrowser(ua: string): string {
  if (/edg\//i.test(ua)) return 'Edge';
  if (/opr\/|opera/i.test(ua)) return 'Opera';
  if (/chrome|crios/i.test(ua)) return 'Chrome';
  if (/firefox|fxios/i.test(ua)) return 'Firefox';
  if (/safari/i.test(ua)) return 'Safari';
  return 'Other';
}

function detectOS(ua: string): string {
  if (/windows/i.test(ua)) return 'Windows';
  if (/android/i.test(ua)) return 'Android';
  if (/iphone|ipad|ipod/i.test(ua)) return 'iOS';
  if (/mac os x/i.test(ua)) return 'macOS';
  if (/linux/i.test(ua)) return 'Linux';
  return 'Other';
}

let activeSessionId: string | null = null;
let sessionStartMs = 0;
const viewedSections = new Set<string>();
let heartbeatTimer: number | null = null;

function getOrCreateSessionId(): string {
  const key = 'mcd_analytics_session_id';
  const existing = window.sessionStorage.getItem(key);
  if (existing) return existing;
  const fresh =
    typeof crypto !== 'undefined' && 'randomUUID' in crypto
      ? crypto.randomUUID()
      : `sess_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
  window.sessionStorage.setItem(key, fresh);
  return fresh;
}

async function patchSession() {
  if (!activeSessionId) return;
  const durationSeconds = Math.max(0, Math.round((Date.now() - sessionStartMs) / 1000));
  try {
    await fetch(
      `${SUPABASE_URL}/rest/v1/visitor_sessions?id=eq.${encodeURIComponent(activeSessionId)}`,
      {
        method: 'PATCH',
        headers: { ...headers, Prefer: 'return=minimal' },
        body: JSON.stringify({
          last_seen_at: new Date().toISOString(),
          duration_seconds: durationSeconds,
          sections_viewed: Array.from(viewedSections),
        }),
        keepalive: true,
      }
    );
  } catch {
    // Silent fail so analytics never disrupts the visitor experience
  }
}

export async function trackEvent(eventType: string, label: string) {
  if (!activeSessionId || !hasAnalyticsConsent()) return;
  try {
    await fetch(`${SUPABASE_URL}/rest/v1/visitor_events`, {
      method: 'POST',
      headers: { ...headers, Prefer: 'return=minimal' },
      body: JSON.stringify({
        session_id: activeSessionId,
        event_type: eventType,
        label,
      }),
      keepalive: true,
    });
  } catch {
    // Silent fail
  }
}

export function initAnalytics(): () => void {
  if (typeof window === 'undefined') return () => {};
  // DPDP Act 2023 Section 6: Never collect personal data without affirmative opt-in consent
  if (!hasAnalyticsConsent()) return () => {};
  // Do not track visits to the /admin page itself
  if (window.location.pathname.startsWith('/admin')) return () => {};
  // Do not track the site owner's own visits after logging into /admin
  if (window.localStorage.getItem('mcd_ignore_analytics') === 'true') return () => {};

  const ua = navigator.userAgent || '';
  // Ignore Vercel screenshot bots, crawlers, and headless browsers
  if (
    /bot|crawl|spider|headless|vercel|lighthouse|pagespeed|slurp|mediapartners/i.test(ua) ||
    navigator.webdriver === true ||
    (window.screen.width === 800 && window.screen.height === 600 && /linux/i.test(ua))
  ) {
    return () => {};
  }
  activeSessionId = getOrCreateSessionId();
  sessionStartMs = Date.now();

  const startTracking = async () => {
    let ipAddress: string | null = null;
    try {
      const ipRes = await fetch('https://api.ipify.org?format=json');
      if (ipRes.ok) {
        const ipData = (await ipRes.json()) as { ip?: string };
        ipAddress = ipData.ip || null;
      }
    } catch {
      ipAddress = null;
    }

    // Ignore owner's known IPs (never saved to database footfall count)
    const defaultIgnoredIps = ['192.168.1.12'];
    const ignoredIpsRaw = window.localStorage.getItem('mcd_ignored_ips') || '[]';
    try {
      const ignoredIps = [...defaultIgnoredIps, ...(JSON.parse(ignoredIpsRaw) as string[])];
      if (ipAddress && ignoredIps.includes(ipAddress)) {
        return;
      }
    } catch {
      if (ipAddress && defaultIgnoredIps.includes(ipAddress)) {
        return;
      }
    }

    const payload = {
      id: activeSessionId,
      started_at: new Date().toISOString(),
      last_seen_at: new Date().toISOString(),
      duration_seconds: 0,
      device: detectDevice(ua),
      browser: detectBrowser(ua),
      os: detectOS(ua),
      screen_size: `${window.screen.width}×${window.screen.height}`,
      referrer: document.referrer || 'Direct',
      landing_path: window.location.pathname + window.location.hash,
      sections_viewed: [],
      user_agent: ua.slice(0, 240),
      ip_address: ipAddress,
    };

    fetch(`${SUPABASE_URL}/rest/v1/visitor_sessions`, {
      method: 'POST',
      headers: { ...headers, Prefer: 'resolution=ignore-duplicates,return=minimal' },
      body: JSON.stringify(payload),
      keepalive: true,
    }).catch(() => {});
  };

  startTracking();

  // Track sections as visitor scrolls through them
  const sectionIds = [
    'home',
    'about',
    'portfolio',
    'pharmaceutical',
    'nutraceutical',
    'cosmetics',
    'fmcg',
    'branding',
    'social-media',
    'outdoor',
    'process',
    'experience',
    'testimonials',
    'contact',
  ];

  const observer = new IntersectionObserver(
    (entries) => {
      let changed = false;
      for (const entry of entries) {
        if (entry.isIntersecting && entry.target.id && !viewedSections.has(entry.target.id)) {
          viewedSections.add(entry.target.id);
          changed = true;
          trackEvent('section_view', entry.target.id);
        }
      }
      if (changed) {
        patchSession();
      }
    },
    { threshold: 0.2 }
  );

  sectionIds.forEach((id) => {
    const el = document.getElementById(id);
    if (el) observer.observe(el);
  });

  // Heartbeat every 15s to update duration
  heartbeatTimer = window.setInterval(patchSession, 15000);

  const onVisibility = () => {
    if (document.visibilityState === 'hidden') {
      patchSession();
    }
  };
  const onBeforeUnload = () => {
    patchSession();
  };

  document.addEventListener('visibilitychange', onVisibility);
  window.addEventListener('beforeunload', onBeforeUnload);

  return () => {
    observer.disconnect();
    if (heartbeatTimer !== null) {
      window.clearInterval(heartbeatTimer);
      heartbeatTimer = null;
    }
    document.removeEventListener('visibilitychange', onVisibility);
    window.removeEventListener('beforeunload', onBeforeUnload);
    activeSessionId = null;
    viewedSections.clear();
  };
}

export async function fetchAnalyticsData(): Promise<{
  sessions: VisitorSession[];
  events: VisitorEvent[];
}> {
  const authHeaders = await getAuthHeaders();
  const [sessionsRes, eventsRes] = await Promise.all([
    fetch(`${SUPABASE_URL}/rest/v1/visitor_sessions?select=*&order=started_at.desc&limit=200`, {
      headers: authHeaders,
    }),
    fetch(`${SUPABASE_URL}/rest/v1/visitor_events?select=*&order=created_at.desc&limit=300`, {
      headers: authHeaders,
    }),
  ]);

  if (sessionsRes.status === 401 || sessionsRes.status === 403) {
    throw new Error('Unauthorized. Please sign in again as Admin.');
  }
  if (!sessionsRes.ok) {
    throw new Error('Could not load visitor sessions.');
  }

  const sessions = (await sessionsRes.json()) as VisitorSession[];
  const events = eventsRes.ok ? ((await eventsRes.json()) as VisitorEvent[]) : [];
  return { sessions, events };
}
