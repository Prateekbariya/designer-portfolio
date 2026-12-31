import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ShieldCheck, X, Cookie, Lock, Mail, CheckCircle2 } from 'lucide-react';
import { getConsent, saveConsent } from '../../services/consentService';
import { siteConfig } from '../../data/siteConfig';

interface PrivacyModalProps {
  open: boolean;
  initialTab?: 'notice' | 'preferences';
  onClose: () => void;
}

export const PrivacyModal: React.FC<PrivacyModalProps> = ({
  open,
  initialTab = 'notice',
  onClose,
}) => {
  const [tab, setTab] = useState<'notice' | 'preferences'>(initialTab);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(false);
  const [savedFeedback, setSavedFeedback] = useState('');

  useEffect(() => {
    if (open) {
      setTab(initialTab);
      setAnalyticsEnabled(getConsent()?.analytics === true);
      setSavedFeedback('');
    }
  }, [open, initialTab]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const handleSavePreferences = () => {
    saveConsent(analyticsEnabled, analyticsEnabled ? 'accepted' : 'declined');
    setSavedFeedback(
      analyticsEnabled
        ? 'Analytics preference saved (Enabled).'
        : 'Optional analytics disabled. Consent withdrawn.'
    );
    window.setTimeout(() => {
      onClose();
    }, 650);
  };

  const handleWithdrawAll = () => {
    setAnalyticsEnabled(false);
    saveConsent(false, 'declined');
    setSavedFeedback('All optional consent withdrawn immediately.');
    window.setTimeout(() => {
      onClose();
    }, 650);
  };

  const currentConsent = getConsent();

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Privacy Notice and DPDP Act 2023 Consent Settings"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[86vh] flex flex-col rounded-3xl bg-[#0D111A] border border-white/15 text-[#E2E8F0] shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-white/10 flex items-start justify-between gap-4 shrink-0">
              <div className="flex items-start gap-3">
                <span className="w-10 h-10 rounded-xl bg-[#2563EB]/20 border border-[#3B82F6]/35 text-[#60A5FA] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </span>
                <div>
                  <h2 className="font-display text-lg font-semibold text-white">
                    Privacy Notice &amp; Consent Settings
                  </h2>
                  <p className="text-xs text-[#94A3B8] mt-0.5">
                    Aligned with India&rsquo;s Digital Personal Data Protection (DPDP) Act, 2023 ·
                    Version 1.0
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close privacy notice"
                className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/12 text-[#94A3B8] hover:text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Tabs */}
            <div className="px-6 pt-4 flex gap-2 border-b border-white/10 shrink-0">
              <button
                type="button"
                onClick={() => setTab('notice')}
                className={`px-4 py-2 text-xs font-medium rounded-t-xl border-b-2 transition-colors cursor-pointer ${
                  tab === 'notice'
                    ? 'border-[#3B82F6] text-white bg-white/5'
                    : 'border-transparent text-[#94A3B8] hover:text-white'
                }`}
              >
                Privacy Notice
              </button>
              <button
                type="button"
                onClick={() => setTab('preferences')}
                className={`px-4 py-2 text-xs font-medium rounded-t-xl border-b-2 transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                  tab === 'preferences'
                    ? 'border-[#3B82F6] text-white bg-white/5'
                    : 'border-transparent text-[#94A3B8] hover:text-white'
                }`}
              >
                <Cookie className="w-3.5 h-3.5" />
                Cookie &amp; Consent Controls
              </button>
            </div>

            {/* Body */}
            <div className="p-6 overflow-y-auto space-y-5 text-xs leading-relaxed text-[#CBD5E1]">
              {tab === 'notice' ? (
                <>
                  <section className="space-y-1.5">
                    <h3 className="font-display text-sm font-semibold text-white">
                      1. Data Fiduciary
                    </h3>
                    <p>
                      <strong className="text-white">Master Creative Designer</strong> (
                      {siteConfig.designerName}), Vadodara, Gujarat, India. This notice explains
                      what personal data is collected on{' '}
                      <span className="text-white">www.mastercreativedesigner.com</span>, why it is
                      used, and how you can exercise your rights under the DPDP Act, 2023.
                    </p>
                  </section>

                  <section className="space-y-2">
                    <h3 className="font-display text-sm font-semibold text-white">
                      2. Personal Data Collected &amp; Specific Purpose (Section 5)
                    </h3>
                    <ul className="space-y-2 list-disc pl-5">
                      <li>
                        <strong className="text-white">Project Inquiry Form (Voluntary):</strong>{' '}
                        Name, email address, optional phone/WhatsApp number, optional company name,
                        project type, and project details — collected strictly to reply to your
                        inquiry and discuss design services. Stored in Supabase (AWS Mumbai, <code className="font-mono-meta">ap-south-1</code>)
                        and delivered via Web3Forms to{' '}
                        <code className="font-mono-meta">{siteConfig.contact.emailPlaceholder}</code>.
                      </li>
                      <li>
                        <strong className="text-white">
                          Optional Usage Analytics (Only After Your Consent):
                        </strong>{' '}
                        If you explicitly click &ldquo;Accept All&rdquo; or enable Analytics below,
                        we collect IP address, browser/OS/device type, screen size, referrer,
                        sections viewed, time spent, and CV download events to understand portfolio
                        usage and improve user experience. If you decline, none of this runs.
                      </li>
                      <li>
                        <strong className="text-white">Essential Browser Storage:</strong> Stores
                        your consent choice (<code className="font-mono-meta">mcd_dpdp_consent_v1</code>)
                        so we respect your preference on future visits.
                      </li>
                      <li>
                        <strong className="text-white">Third-Party Embeds:</strong> The Contact
                        section embeds Google Maps to display our Vadodara location; interacting
                        with the map is governed by Google&rsquo;s Privacy Policy.
                      </li>
                    </ul>
                  </section>

                  <section className="space-y-1.5">
                    <h3 className="font-display text-sm font-semibold text-white">
                      3. Retention &amp; Security
                    </h3>
                    <p>
                      We do not sell, rent, or trade your personal data. Inquiry records are
                      retained only as long as necessary to communicate with you about your project
                      or until you request erasure. Data is transmitted over HTTPS/TLS and stored in
                      access-controlled databases with Row-Level Security (RLS).
                    </p>
                  </section>

                  <section className="space-y-1.5">
                    <h3 className="font-display text-sm font-semibold text-white">
                      4. Your Rights as a Data Principal (Sections 11–14)
                    </h3>
                    <ul className="space-y-1 list-disc pl-5">
                      <li>
                        <strong className="text-white">Right to Access:</strong> Request a summary
                        of personal data held about you and processing details.
                      </li>
                      <li>
                        <strong className="text-white">Right to Correction &amp; Erasure:</strong>{' '}
                        Ask to update, correct, or permanently delete your inquiry or analytics
                        data.
                      </li>
                      <li>
                        <strong className="text-white">Right to Withdraw Consent:</strong> Switch
                        off analytics consent anytime from the{' '}
                        <button
                          type="button"
                          onClick={() => setTab('preferences')}
                          className="text-[#60A5FA] hover:underline cursor-pointer"
                        >
                          Cookie &amp; Consent Controls
                        </button>{' '}
                        tab.
                      </li>
                      <li>
                        <strong className="text-white">Right to Grievance Redressal:</strong> Raise
                        any privacy concern with the Grievance Officer below. If unresolved, you
                        have the right to approach the Data Protection Board of India.
                      </li>
                      <li>
                        <strong className="text-white">Right to Nominate:</strong> Nominate another
                        person to exercise these rights in the event of death or incapacity.
                      </li>
                    </ul>
                  </section>

                  <section className="space-y-1.5">
                    <h3 className="font-display text-sm font-semibold text-white">
                      5. Language Option &amp; Grievance Officer Contact
                    </h3>
                    <p>
                      This notice is available in English. You may request a copy in Gujarati,
                      Hindi, or any other language listed in the Eighth Schedule to the Constitution
                      of India by emailing us.
                    </p>
                    <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 space-y-1 mt-2">
                      <p className="text-white font-medium flex items-center gap-2">
                        <Mail className="w-3.5 h-3.5 text-[#60A5FA]" />
                        Grievance Officer / Contact: {siteConfig.designerName}
                      </p>
                      <p>
                        Email:{' '}
                        <a
                          href={`mailto:${siteConfig.contact.emailPlaceholder}?subject=DPDP%20Privacy%20%2F%20Data%20Request`}
                          className="text-[#60A5FA] hover:underline"
                        >
                          {siteConfig.contact.emailPlaceholder}
                        </a>
                      </p>
                      <p>Phone / WhatsApp: {siteConfig.contact.phonePlaceholder}</p>
                      <p>Address: Vadodara, Gujarat, India</p>
                    </div>
                  </section>
                </>
              ) : (
                <div className="space-y-4">
                  <p className="text-[#CBD5E1]">
                    Manage your privacy preferences below. In accordance with Section 6 of the DPDP
                    Act, 2023, optional analytics tracking runs only after your explicit consent and
                    can be withdrawn at any time.
                  </p>

                  {/* Essential Storage */}
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <Lock className="w-3.5 h-3.5 text-emerald-400" />
                        <h4 className="font-display text-sm font-semibold text-white">
                          Essential Functionality Storage
                        </h4>
                      </div>
                      <p className="text-[#94A3B8]">
                        Required to remember your consent choice so we do not repeatedly prompt you.
                      </p>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-[10px] font-medium shrink-0">
                      Always On
                    </span>
                  </div>

                  {/* Analytics Toggle */}
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <h4 className="font-display text-sm font-semibold text-white">
                        Portfolio Usage Analytics
                      </h4>
                      <p className="text-[#94A3B8]">
                        Records IP address, device/browser/OS, screen size, referrer, viewed
                        sections, time spent, and CV downloads to improve this website.
                      </p>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={analyticsEnabled}
                      aria-label="Toggle portfolio usage analytics consent"
                      onClick={() => setAnalyticsEnabled((prev) => !prev)}
                      className={`relative w-11 h-6 rounded-full transition-colors shrink-0 cursor-pointer ${
                        analyticsEnabled ? 'bg-[#2563EB]' : 'bg-white/20'
                      }`}
                    >
                      <span
                        className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white transition-transform ${
                          analyticsEnabled ? 'translate-x-5' : 'translate-x-0'
                        }`}
                      />
                    </button>
                  </div>

                  {currentConsent && (
                    <p className="text-[11px] text-[#94A3B8]">
                      Last updated: {new Date(currentConsent.decidedAt).toLocaleString('en-IN')} ·
                      Current status:{' '}
                      <strong className="text-white">
                        {currentConsent.analytics ? 'Analytics Enabled' : 'Essential Only'}
                      </strong>
                    </p>
                  )}

                  {savedFeedback && (
                    <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-200 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>{savedFeedback}</span>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-2.5 pt-2">
                    <button
                      type="button"
                      onClick={handleSavePreferences}
                      className="px-5 py-2.5 rounded-full bg-[#2563EB] hover:bg-[#3B82F6] text-white text-xs font-medium transition-colors cursor-pointer"
                    >
                      Save Preferences
                    </button>
                    <button
                      type="button"
                      onClick={handleWithdrawAll}
                      className="px-4 py-2.5 rounded-full bg-white/8 hover:bg-white/15 border border-white/15 text-[#E2E8F0] text-xs font-medium transition-colors cursor-pointer"
                    >
                      Withdraw Optional Consent
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
