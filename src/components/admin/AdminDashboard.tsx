import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Activity,
  Check,
  CheckCircle2,
  Clock,
  Clock3,
  Eye,
  EyeOff,
  Inbox,
  Lock,
  Mail,
  MessageCircle,
  Monitor,
  RefreshCw,
  Reply,
  Search,
  Smartphone,
  Tablet,
  Trash2,
  Users,
} from 'lucide-react';
import {
  fetchAnalyticsData,
  type VisitorEvent,
  type VisitorSession,
} from '../../services/analyticsService';
import {
  deleteInquiry,
  fetchInquiries,
  markInquiryStatus,
  type InquiryRecord,
  type InquiryStatus,
} from '../../services/contactService';
import {
  checkSessionValidity,
  getLockoutRemainingMs,
  getStoredAuthSession,
  sendPasswordReset,
  signInWithPassword,
  signOut,
  touchSessionActivity,
} from '../../services/authService';
import { BrandLogo } from '../ui/BrandLogo';

function formatDuration(seconds: number): string {
  if (seconds < 60) return `${seconds}s`;
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}m ${s}s`;
}

function formatWhatsAppUrl(phone: string | null, name: string, projectType: string | null): string | null {
  if (!phone) return null;
  let digits = phone.replace(/\D/g, '');
  if (digits.length < 7) return null;
  if (digits.length === 10) digits = `91${digits}`;
  const text = `Hi ${name}, thank you for contacting Master Creative Designer regarding ${projectType || 'your project'}.`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

function formatDateTime(iso: string): string {
  try {
    return new Date(iso).toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
  } catch {
    return iso;
  }
}

export const AdminDashboard: React.FC = () => {
  const [unlocked, setUnlocked] = useState<boolean>(() => {
    return getStoredAuthSession() !== null;
  });
  const [adminEmail, setAdminEmail] = useState<string>(() => {
    return getStoredAuthSession()?.user.email || '';
  });
  const [activeTab, setActiveTab] = useState<'analytics' | 'inquiries'>(() => {
    if (typeof window === 'undefined') return 'analytics';
    return window.location.pathname.startsWith('/admin/inquiries') ? 'inquiries' : 'analytics';
  });
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [lockoutMs, setLockoutMs] = useState<number>(() => getLockoutRemainingMs());
  const [authLoading, setAuthLoading] = useState(false);
  const [pinError, setPinError] = useState('');
  const [resetNotice, setResetNotice] = useState('');

  const [sessions, setSessions] = useState<VisitorSession[]>([]);
  const [events, setEvents] = useState<VisitorEvent[]>([]);
  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);
  const [inquiryFilter, setInquiryFilter] = useState<'all' | 'remaining' | 'replied'>('all');
  const [inquirySearch, setInquirySearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const switchTab = useCallback((tab: 'analytics' | 'inquiries') => {
    setActiveTab(tab);
    if (typeof window !== 'undefined') {
      const nextPath = tab === 'inquiries' ? '/admin/inquiries' : '/admin';
      if (window.location.pathname !== nextPath) {
        window.history.pushState({}, '', nextPath);
      }
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onPopState = () => {
      setActiveTab(
        window.location.pathname.startsWith('/admin/inquiries') ? 'inquiries' : 'analytics'
      );
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [data, inquiryRows] = await Promise.all([
        fetchAnalyticsData(),
        fetchInquiries().catch(() => [] as InquiryRecord[]),
      ]);
      setSessions(data.sessions);
      setEvents(data.events);
      setInquiries(inquiryRows);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load analytics.');
    } finally {
      setLoading(false);
    }
  }, []);

  const handleSetInquiryStatus = async (item: InquiryRecord, nextStatus: InquiryStatus) => {
    await markInquiryStatus(item.id, nextStatus);
    setInquiries((prev) =>
      prev.map((row) => (row.id === item.id ? { ...row, status: nextStatus } : row))
    );
  };

  const handleToggleInquiryStatus = async (item: InquiryRecord) => {
    const nextStatus: InquiryStatus = item.status === 'new' ? 'read' : 'new';
    await handleSetInquiryStatus(item, nextStatus);
  };

  const handleToggleReplied = async (item: InquiryRecord) => {
    const nextStatus: InquiryStatus = item.status === 'replied' ? 'read' : 'replied';
    await handleSetInquiryStatus(item, nextStatus);
  };

  const inquiryStats = useMemo(() => {
    const total = inquiries.length;
    const replied = inquiries.filter((i) => i.status === 'replied').length;
    const remaining = total - replied;
    const unread = inquiries.filter((i) => i.status === 'new').length;
    return { total, replied, remaining, unread };
  }, [inquiries]);

  const filteredInquiries = useMemo(() => {
    const q = inquirySearch.trim().toLowerCase();
    return inquiries.filter((i) => {
      if (inquiryFilter === 'replied' && i.status !== 'replied') return false;
      if (inquiryFilter === 'remaining' && i.status === 'replied') return false;
      if (!q) return true;
      return (
        i.name.toLowerCase().includes(q) ||
        i.email.toLowerCase().includes(q) ||
        (i.phone || '').toLowerCase().includes(q) ||
        (i.company || '').toLowerCase().includes(q) ||
        (i.project_type || '').toLowerCase().includes(q) ||
        i.details.toLowerCase().includes(q)
      );
    });
  }, [inquiries, inquiryFilter, inquirySearch]);

  const handleDeleteInquiry = async (id: string) => {
    await deleteInquiry(id);
    setInquiries((prev) => prev.filter((row) => row.id !== id));
  };

  useEffect(() => {
    if (!unlocked) return;
    loadData();
  }, [unlocked, loadData]);

  // Live lockout countdown timer (15 minutes after 5 failed attempts)
  useEffect(() => {
    if (unlocked || lockoutMs <= 0) return;
    const timer = window.setInterval(() => {
      const remaining = getLockoutRemainingMs();
      setLockoutMs(remaining);
      if (remaining === 0) {
        setPinError('');
      }
    }, 1000);
    return () => window.clearInterval(timer);
  }, [unlocked, lockoutMs]);

  // Inactivity auto-logout (30 min) & maximum session lifetime (12h / 7d Remember Me)
  useEffect(() => {
    if (!unlocked) return;

    const handleActivity = () => {
      touchSessionActivity();
    };

    const enforcePolicy = async () => {
      const check = checkSessionValidity();
      if (!check.valid) {
        await signOut();
        setUnlocked(false);
        setAdminEmail('');
        setPasswordInput('');
        setSessions([]);
        setEvents([]);
        setInquiries([]);
        if (check.reason === 'inactive') {
          setPinError('Session expired due to 30 minutes of inactivity. Please sign in again.');
        } else if (check.reason === 'expired_lifetime') {
          setPinError('Maximum session lifetime reached. Please sign in again.');
        }
      }
    };

    const activityEvents: (keyof WindowEventMap)[] = [
      'mousemove',
      'mousedown',
      'keydown',
      'scroll',
      'touchstart',
    ];
    activityEvents.forEach((evt) => window.addEventListener(evt, handleActivity, { passive: true }));
    const onVisibility = () => {
      if (document.visibilityState === 'visible') {
        void enforcePolicy();
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    const interval = window.setInterval(() => {
      void enforcePolicy();
    }, 15_000);

    return () => {
      activityEvents.forEach((evt) => window.removeEventListener(evt, handleActivity));
      document.removeEventListener('visibilitychange', onVisibility);
      window.clearInterval(interval);
    };
  }, [unlocked]);

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    setPinError('');
    setResetNotice('');
    const currentLock = getLockoutRemainingMs();
    if (currentLock > 0) {
      setLockoutMs(currentLock);
      return;
    }
    if (!emailInput.trim() || !passwordInput) {
      setPinError('Please enter your email address and password.');
      return;
    }
    setAuthLoading(true);
    const res = await signInWithPassword(emailInput, passwordInput, rememberMe);
    setAuthLoading(false);
    if (res.ok && res.session) {
      setUnlocked(true);
      setLockoutMs(0);
      setAdminEmail(res.session.user.email || emailInput.trim());
      setPasswordInput('');
      // Permanently exclude this owner browser/device from visitor footfall count
      window.localStorage.setItem('mcd_ignore_analytics', 'true');
    } else {
      setLockoutMs(getLockoutRemainingMs());
      setPinError(res.error || 'Incorrect email or password. Please try again.');
    }
  };

  const handleForgotPassword = async () => {
    setPinError('');
    const res = await sendPasswordReset(emailInput);
    if (res.ok) {
      setResetNotice(res.message);
    } else {
      setPinError(res.message);
    }
  };

  const handleLogout = async () => {
    await signOut();
    setUnlocked(false);
    setAdminEmail('');
    setPasswordInput('');
    setSessions([]);
    setEvents([]);
    setInquiries([]);
  };

  const stats = useMemo(() => {
    const totalVisits = sessions.length;
    const todayStr = new Date().toISOString().slice(0, 10);
    const todayVisits = sessions.filter((s) => s.started_at.slice(0, 10) === todayStr).length;
    const avgDuration =
      totalVisits > 0
        ? Math.round(sessions.reduce((acc, s) => acc + (s.duration_seconds || 0), 0) / totalVisits)
        : 0;
    const totalSectionViews = sessions.reduce(
      (acc, s) => acc + (s.sections_viewed?.length || 0),
      0
    );
    const cvDownloads = events.filter((e) => e.event_type === 'cv_download').length;

    const sectionCounts: Record<string, number> = {};
    const deviceCounts: Record<string, number> = {};
    const browserCounts: Record<string, number> = {};

    for (const s of sessions) {
      const dev = s.device || 'Unknown';
      deviceCounts[dev] = (deviceCounts[dev] || 0) + 1;
      const br = s.browser || 'Unknown';
      browserCounts[br] = (browserCounts[br] || 0) + 1;
      for (const sec of s.sections_viewed || []) {
        sectionCounts[sec] = (sectionCounts[sec] || 0) + 1;
      }
    }

    const topSections = Object.entries(sectionCounts).sort((a, b) => b[1] - a[1]);
    const topDevices = Object.entries(deviceCounts).sort((a, b) => b[1] - a[1]);
    const topBrowsers = Object.entries(browserCounts).sort((a, b) => b[1] - a[1]);

    return {
      totalVisits,
      todayVisits,
      avgDuration,
      totalSectionViews,
      cvDownloads,
      topSections,
      topDevices,
      topBrowsers,
    };
  }, [sessions, events]);

  if (!unlocked) {
    return (
      <div className="min-h-screen bg-[#07090E] text-white flex items-center justify-center p-6">
        <form
          onSubmit={handleUnlock}
          className="w-full max-w-sm p-8 rounded-3xl border border-white/15 bg-[#0C1220] shadow-2xl space-y-6"
        >
          <div className="flex flex-col items-center text-center gap-3">
            <BrandLogo compact />
            <span className="w-12 h-12 rounded-2xl bg-[#38BDF8]/10 border border-[#38BDF8]/30 flex items-center justify-center text-[#38BDF8]">
              <Lock className="w-5 h-5" />
            </span>
            <div>
              <h1 className="font-display text-2xl font-semibold text-white">Admin Login</h1>
              <p className="text-xs text-[#94A3B8] mt-1">
                Secured by Supabase Auth · Sign in with your admin email.
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <input
              type="email"
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              placeholder="Admin Email"
              autoComplete="email"
              className="w-full px-4 py-3 rounded-xl bg-[#07090E] border border-white/15 text-white placeholder:text-[#64748B] focus:outline-none focus:border-[#38BDF8] text-sm"
            />
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="Password"
                autoComplete="current-password"
                disabled={lockoutMs > 0}
                className="w-full pl-4 pr-11 py-3 rounded-xl bg-[#07090E] border border-white/15 text-white placeholder:text-[#64748B] focus:outline-none focus:border-[#38BDF8] text-sm disabled:opacity-50"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                disabled={lockoutMs > 0}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-white transition-colors p-1 cursor-pointer disabled:opacity-50"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            <label className="flex items-center gap-2 text-xs text-[#94A3B8] cursor-pointer select-none pt-0.5">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                disabled={lockoutMs > 0}
                className="w-3.5 h-3.5 rounded border-white/20 accent-[#2563EB] cursor-pointer"
              />
              <span>Remember me on this device (7 days)</span>
            </label>
            {lockoutMs > 0 && (
              <div className="p-3 rounded-xl bg-rose-500/12 border border-rose-500/35 text-xs text-rose-200 font-mono-meta">
                Account locked. Try again in{' '}
                {String(Math.floor(lockoutMs / 60000)).padStart(2, '0')}:
                {String(Math.floor((lockoutMs % 60000) / 1000)).padStart(2, '0')}
              </div>
            )}
            {pinError && lockoutMs === 0 && (
              <p className="text-xs text-rose-400 leading-relaxed">{pinError}</p>
            )}
            {resetNotice && <p className="text-xs text-emerald-300 leading-relaxed">{resetNotice}</p>}
          </div>

          <button
            type="submit"
            disabled={authLoading || lockoutMs > 0}
            className="w-full py-3 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-60 text-white text-sm font-semibold transition-colors cursor-pointer disabled:cursor-not-allowed"
          >
            {lockoutMs > 0
              ? 'Temporarily Locked'
              : authLoading
                ? 'Signing in...'
                : 'Login to Dashboard'}
          </button>

          <p className="text-[10.5px] text-center text-[#64748B] leading-relaxed">
            Auto logout after 30m idle · Max 12h session (7d w/ Remember Me) · 5 attempts lockout
          </p>

          <div className="flex items-center justify-between text-xs text-[#94A3B8]">
            <button
              type="button"
              onClick={handleForgotPassword}
              className="hover:text-[#38BDF8] transition-colors cursor-pointer"
            >
              Forgot password?
            </button>
            <a href="/" className="hover:text-[#38BDF8] transition-colors">
              ← Back to Portfolio
            </a>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#07090E] text-[#F8FAFC] p-5 sm:p-8 lg:p-10">
      <div className="max-w-[1400px] mx-auto space-y-8">
        {/* Top Bar */}
        <header className="space-y-5 pb-6 border-b border-white/10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div>
                <p className="font-mono-meta text-[11px] uppercase tracking-[0.16em] text-[#38BDF8]">
                  Master Creative Designer
                </p>
                <h1 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                  {activeTab === 'analytics'
                    ? 'Visitor Analytics & Footprints'
                    : 'Project Inquiries Overview'}
                </h1>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {adminEmail && (
                <span className="hidden sm:inline-block font-mono-meta text-[11px] text-[#94A3B8] px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
                  {adminEmail}
                </span>
              )}
              <button
                type="button"
                onClick={loadData}
                disabled={loading}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/15 bg-white/5 hover:border-[#38BDF8] text-xs font-medium text-white transition-colors cursor-pointer disabled:opacity-60"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
                Refresh
              </button>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-rose-500/35 bg-rose-500/10 hover:bg-rose-500/20 text-xs font-medium text-rose-200 transition-colors cursor-pointer"
              >
                Logout
              </button>
            </div>
          </div>

          {/* Dedicated Page Tabs */}
          <nav
            aria-label="Admin dashboard sections"
            className="inline-flex flex-wrap items-center gap-1.5 p-1 rounded-2xl border border-white/10 bg-[#0C1220]"
          >
            <button
              type="button"
              onClick={() => switchTab('analytics')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                activeTab === 'analytics'
                  ? 'bg-[#2563EB] text-white shadow-sm'
                  : 'text-[#94A3B8] hover:text-white hover:bg-white/5'
              }`}
            >
              <Activity className="w-3.5 h-3.5" />
              Visitor Analytics &amp; Footprints
            </button>
            <button
              type="button"
              onClick={() => switchTab('inquiries')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                activeTab === 'inquiries'
                  ? 'bg-[#2563EB] text-white shadow-sm'
                  : 'text-[#94A3B8] hover:text-white hover:bg-white/5'
              }`}
            >
              <Inbox className="w-3.5 h-3.5" />
              Project Inquiries Overview
              {inquiryStats.remaining > 0 && (
                <span
                  className={`font-mono-meta text-[10px] px-1.5 py-0.5 rounded-full ${
                    activeTab === 'inquiries'
                      ? 'bg-white/20 text-white'
                      : 'bg-amber-500/20 text-amber-300'
                  }`}
                >
                  {inquiryStats.remaining}
                </span>
              )}
            </button>
          </nav>
        </header>

        {error && (
          <div className="p-4 rounded-2xl border border-rose-500/40 bg-rose-500/10 text-rose-200 text-sm">
            {error}
          </div>
        )}

        {activeTab === 'analytics' ? (
          <div className="space-y-8">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-6 rounded-2xl border border-white/10 bg-[#0C1220]">
            <div className="flex items-center justify-between text-[#38BDF8] mb-3">
              <span className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[#94A3B8]">
                Total Visits
              </span>
              <Users className="w-4 h-4" />
            </div>
            <p className="text-3xl font-bold text-white tabular-nums">{stats.totalVisits}</p>
          </div>

          <div className="p-6 rounded-2xl border border-white/10 bg-[#0C1220]">
            <div className="flex items-center justify-between text-[#38BDF8] mb-3">
              <span className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[#94A3B8]">
                Today&apos;s Visits
              </span>
              <Activity className="w-4 h-4" />
            </div>
            <p className="text-3xl font-bold text-white tabular-nums">{stats.todayVisits}</p>
          </div>

          <div className="p-6 rounded-2xl border border-white/10 bg-[#0C1220]">
            <div className="flex items-center justify-between text-[#38BDF8] mb-3">
              <span className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[#94A3B8]">
                Avg. Time on Site
              </span>
              <Clock className="w-4 h-4" />
            </div>
            <p className="text-3xl font-bold text-white tabular-nums">
              {formatDuration(stats.avgDuration)}
            </p>
          </div>

          <div className="p-6 rounded-2xl border border-white/10 bg-[#0C1220]">
            <div className="flex items-center justify-between text-[#38BDF8] mb-3">
              <span className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[#94A3B8]">
                CV Downloads
              </span>
              <Eye className="w-4 h-4" />
            </div>
            <p className="text-3xl font-bold text-white tabular-nums">{stats.cvDownloads}</p>
            <p className="text-[11px] text-[#94A3B8] mt-1">
              {stats.totalSectionViews} section views tracked
            </p>
          </div>
        </div>

        {/* Breakdown Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Top Sections */}
          <div className="lg:col-span-2 p-6 rounded-2xl border border-white/10 bg-[#0C1220] space-y-4">
            <h2 className="font-display text-lg font-semibold text-white">Most Viewed Sections</h2>
            {stats.topSections.length === 0 ? (
              <p className="text-sm text-[#94A3B8]">
                No section data yet. Visit your live site to start tracking!
              </p>
            ) : (
              <div className="space-y-3">
                {stats.topSections.map(([section, count]) => {
                  const max = stats.topSections[0][1] || 1;
                  const pct = Math.max(6, Math.round((count / max) * 100));
                  return (
                    <div key={section} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="uppercase tracking-wider text-[#E2E8F0] font-medium">
                          {section}
                        </span>
                        <span className="font-mono-meta text-[#38BDF8]">{count}</span>
                      </div>
                      <div className="h-2 rounded-full bg-white/8 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#38BDF8]"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Device & Browser */}
          <div className="p-6 rounded-2xl border border-white/10 bg-[#0C1220] space-y-6">
            <div className="space-y-3">
              <h2 className="font-display text-lg font-semibold text-white">Devices</h2>
              {stats.topDevices.length === 0 ? (
                <p className="text-xs text-[#94A3B8]">No data yet.</p>
              ) : (
                stats.topDevices.map(([dev, count]) => (
                  <div key={dev} className="flex items-center justify-between text-sm">
                    <span className="inline-flex items-center gap-2 text-[#CBD5E1]">
                      {dev === 'Mobile' ? (
                        <Smartphone className="w-4 h-4 text-[#38BDF8]" />
                      ) : dev === 'Tablet' ? (
                        <Tablet className="w-4 h-4 text-[#38BDF8]" />
                      ) : (
                        <Monitor className="w-4 h-4 text-[#38BDF8]" />
                      )}
                      {dev}
                    </span>
                    <span className="font-mono-meta text-xs text-white">{count}</span>
                  </div>
                ))
              )}
            </div>

            <div className="space-y-3 pt-4 border-t border-white/10">
              <h2 className="font-display text-lg font-semibold text-white">Browsers</h2>
              {stats.topBrowsers.length === 0 ? (
                <p className="text-xs text-[#94A3B8]">No data yet.</p>
              ) : (
                stats.topBrowsers.map(([br, count]) => (
                  <div key={br} className="flex items-center justify-between text-sm">
                    <span className="text-[#CBD5E1]">{br}</span>
                    <span className="font-mono-meta text-xs text-white">{count}</span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Recent Visitor Footprints Table */}
        <div className="p-6 rounded-2xl border border-white/10 bg-[#0C1220] space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold text-white">
              Recent Visitor Footprints
            </h2>
            <span className="font-mono-meta text-xs text-[#94A3B8]">
              {events.length} tracked events
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs min-w-[720px]">
              <thead>
                <tr className="border-b border-white/10 text-[#94A3B8] uppercase tracking-wider font-mono-meta">
                  <th className="py-3 pr-4">Date &amp; Time</th>
                  <th className="py-3 pr-4">IP Address</th>
                  <th className="py-3 pr-4">Time Spent</th>
                  <th className="py-3 pr-4">Device / OS</th>
                  <th className="py-3 pr-4">Browser</th>
                  <th className="py-3 pr-4">Screen</th>
                  <th className="py-3 pr-4">Referrer</th>
                  <th className="py-3">Sections Viewed</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/8 text-[#E2E8F0]">
                {sessions.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="py-8 text-center text-[#94A3B8]">
                      No visitor footprints recorded yet. Open your homepage in a tab and scroll!
                    </td>
                  </tr>
                ) : (
                  sessions.map((s) => (
                    <tr key={s.id} className="hover:bg-white/5 transition-colors">
                      <td className="py-3 pr-4 whitespace-nowrap">
                        {formatDateTime(s.started_at)}
                      </td>
                      <td className="py-3 pr-4 font-mono-meta text-[#94A3B8] whitespace-nowrap">
                        {s.ip_address || '—'}
                      </td>
                      <td className="py-3 pr-4 font-mono-meta text-[#38BDF8] whitespace-nowrap">
                        {formatDuration(s.duration_seconds || 0)}
                      </td>
                      <td className="py-3 pr-4 whitespace-nowrap">
                        {s.device || '—'} · {s.os || '—'}
                      </td>
                      <td className="py-3 pr-4 whitespace-nowrap">{s.browser || '—'}</td>
                      <td className="py-3 pr-4 font-mono-meta whitespace-nowrap">
                        {s.screen_size || '—'}
                      </td>
                      <td className="py-3 pr-4 max-w-[160px] truncate">
                        {s.referrer || 'Direct'}
                      </td>
                      <td className="py-3">
                        <div className="flex flex-wrap gap-1">
                          {(s.sections_viewed || []).length === 0 ? (
                            <span className="text-[#64748B]">—</span>
                          ) : (
                            s.sections_viewed.map((sec) => (
                              <span
                                key={sec}
                                className="px-2 py-0.5 rounded-full bg-white/8 border border-white/12 text-[10px] uppercase text-[#CBD5E1]"
                              >
                                {sec}
                              </span>
                            ))
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
          </div>
        ) : (
        /* Project Inquiries Section */
        <section id="admin-inquiries" className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="relative flex-1 min-w-[220px] max-w-md">
              <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={inquirySearch}
                onChange={(e) => setInquirySearch(e.target.value)}
                placeholder="Search by name, email, company, or project..."
                className="w-full pl-10 pr-4 py-2 rounded-full border border-white/12 bg-[#0C1220] text-xs text-white placeholder:text-[#64748B] focus:outline-none focus:border-[#38BDF8]"
              />
            </div>
            <div className="flex items-center gap-1.5">
              {(['all', 'remaining', 'replied'] as const).map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setInquiryFilter(filter)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium capitalize transition-colors cursor-pointer ${
                    inquiryFilter === filter
                      ? 'bg-[#2563EB] text-white'
                      : 'bg-white/5 border border-white/10 text-[#94A3B8] hover:text-white'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          {/* 3 Inquiry KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-6 rounded-2xl border border-white/10 bg-[#0C1220]">
              <div className="flex items-center justify-between text-[#38BDF8] mb-3">
                <span className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[#94A3B8]">
                  Total Inquiries
                </span>
                <Inbox className="w-4 h-4" />
              </div>
              <p className="text-3xl font-bold text-white tabular-nums">{inquiryStats.total}</p>
              <p className="text-[11px] text-[#94A3B8] mt-1">
                {inquiryStats.unread} unread messages
              </p>
            </div>

            <div className="p-6 rounded-2xl border border-white/10 bg-[#0C1220]">
              <div className="flex items-center justify-between text-emerald-400 mb-3">
                <span className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[#94A3B8]">
                  Inquiries Replied Count
                </span>
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <p className="text-3xl font-bold text-white tabular-nums">{inquiryStats.replied}</p>
              <p className="text-[11px] text-[#94A3B8] mt-1">
                {inquiryStats.total > 0
                  ? `${Math.round((inquiryStats.replied / inquiryStats.total) * 100)}% response rate`
                  : 'No replies marked yet'}
              </p>
            </div>

            <div className="p-6 rounded-2xl border border-white/10 bg-[#0C1220]">
              <div className="flex items-center justify-between text-amber-400 mb-3">
                <span className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[#94A3B8]">
                  Remaining Inquiries
                </span>
                <Clock3 className="w-4 h-4" />
              </div>
              <p className="text-3xl font-bold text-white tabular-nums">
                {inquiryStats.remaining}
              </p>
              <p className="text-[11px] text-[#94A3B8] mt-1">
                {inquiryStats.remaining === 0
                  ? 'All caught up!'
                  : `${inquiryStats.remaining} awaiting reply`}
              </p>
            </div>
          </div>

          {/* Project Inquiries Inbox */}
          <div className="p-6 rounded-2xl border border-white/10 bg-[#0C1220] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#38BDF8]" />
                <h3 className="font-display text-lg font-semibold text-white">
                  Project Inquiries Inbox
                </h3>
                {inquiryStats.unread > 0 && (
                  <span className="font-mono-meta text-[10px] px-2 py-0.5 rounded-full bg-[#2563EB] text-white">
                    {inquiryStats.unread} New
                  </span>
                )}
              </div>
              <span className="font-mono-meta text-xs text-[#94A3B8]">
                {filteredInquiries.length} of {inquiryStats.total} shown
              </span>
            </div>

            {filteredInquiries.length === 0 ? (
              <p className="text-sm text-[#94A3B8] py-4">
                {inquiries.length === 0
                  ? 'No inquiries received yet. Submissions from your Contact form will appear here automatically.'
                  : `No ${inquiryFilter} inquiries found.`}
              </p>
            ) : (
              <div className="space-y-3">
                {filteredInquiries.map((item) => (
                  <div
                    key={item.id}
                    className={`p-4 rounded-xl border transition-colors ${
                      item.status === 'replied'
                        ? 'border-emerald-500/30 bg-emerald-500/[0.04]'
                        : item.status === 'new'
                          ? 'border-[#38BDF8]/50 bg-[#38BDF8]/5'
                          : 'border-white/10 bg-white/[0.02]'
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-semibold text-sm text-white">{item.name}</span>
                          {item.company && (
                            <span className="text-xs text-[#94A3B8]">· {item.company}</span>
                          )}
                          {item.status === 'new' && (
                            <span className="font-mono-meta text-[10px] uppercase px-2 py-0.5 rounded-full bg-[#38BDF8]/20 text-[#38BDF8]">
                              New
                            </span>
                          )}
                          {item.status === 'replied' && (
                            <span className="font-mono-meta text-[10px] uppercase px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300">
                              Replied
                            </span>
                          )}
                        </div>
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#94A3B8]">
                          <a
                            href={`mailto:${item.email}?subject=${encodeURIComponent(
                              `Re: ${item.project_type || 'Your Project Inquiry'}`
                            )}`}
                            className="text-[#38BDF8] hover:underline"
                          >
                            {item.email}
                          </a>
                          {item.phone && (
                            <>
                              <span>·</span>
                              <a
                                href={`tel:${item.phone.replace(/\s+/g, '')}`}
                                className="text-emerald-300 hover:underline font-mono-meta"
                              >
                                {item.phone}
                              </a>
                            </>
                          )}
                          <span>·</span>
                          <span className="text-[#CBD5E1]">{item.project_type || 'General'}</span>
                          <span>·</span>
                          <span className="font-mono-meta">{formatDateTime(item.created_at)}</span>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        {formatWhatsAppUrl(item.phone, item.name, item.project_type) && (
                          <a
                            href={formatWhatsAppUrl(item.phone, item.name, item.project_type)!}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/15 hover:bg-emerald-500/25 text-[11px] text-emerald-200 transition-colors"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                            WhatsApp
                          </a>
                        )}
                        <button
                          type="button"
                          onClick={() => handleToggleReplied(item)}
                          className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-[11px] transition-colors cursor-pointer ${
                            item.status === 'replied'
                              ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-200 hover:bg-emerald-500/25'
                              : 'border-white/15 bg-white/5 text-[#E2E8F0] hover:border-emerald-400 hover:text-emerald-200'
                          }`}
                        >
                          <Reply className="w-3.5 h-3.5" />
                          {item.status === 'replied' ? 'Replied' : 'Mark Replied'}
                        </button>
                        {item.status !== 'replied' && (
                          <button
                            type="button"
                            onClick={() => handleToggleInquiryStatus(item)}
                            title={item.status === 'new' ? 'Mark as Read' : 'Mark as New'}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-white/15 bg-white/5 hover:border-[#38BDF8] text-[11px] text-[#E2E8F0] transition-colors cursor-pointer"
                          >
                            <Check className="w-3.5 h-3.5" />
                            {item.status === 'new' ? 'Mark Read' : 'Read'}
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => handleDeleteInquiry(item.id)}
                          aria-label="Delete inquiry"
                          className="p-1.5 rounded-lg border border-rose-500/30 bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                    <p className="text-sm text-[#E2E8F0] mt-3 leading-relaxed whitespace-pre-line">
                      {item.details}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
        )}
      </div>
    </div>
  );
};
