export type ConsentStatus = 'accepted' | 'declined' | 'custom';

export interface ConsentRecord {
  version: string;
  analytics: boolean;
  status: ConsentStatus;
  decidedAt: string;
}

export const CONSENT_STORAGE_KEY = 'mcd_dpdp_consent_v1';
export const CONSENT_VERSION = '1.0';
export const CONSENT_EVENT_NAME = 'mcd-consent-change';

export function getConsent(): ConsentRecord | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ConsentRecord>;
    if (typeof parsed.analytics !== 'boolean' || parsed.version !== CONSENT_VERSION) {
      return null;
    }
    return {
      version: parsed.version,
      analytics: parsed.analytics,
      status: parsed.status ?? (parsed.analytics ? 'accepted' : 'declined'),
      decidedAt: parsed.decidedAt ?? new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export function hasAnalyticsConsent(): boolean {
  return getConsent()?.analytics === true;
}

export function saveConsent(analytics: boolean, status?: ConsentStatus): ConsentRecord {
  const record: ConsentRecord = {
    version: CONSENT_VERSION,
    analytics,
    status: status ?? (analytics ? 'accepted' : 'declined'),
    decidedAt: new Date().toISOString(),
  };

  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(record));
      if (!analytics) {
        window.sessionStorage.removeItem('mcd_analytics_session_id');
      }
    } catch {
      // Ignore storage errors (e.g. private browsing restrictions)
    }
    window.dispatchEvent(new CustomEvent<ConsentRecord>(CONSENT_EVENT_NAME, { detail: record }));
  }

  return record;
}
