import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Cookie, Settings2, X } from 'lucide-react';
import { CONSENT_EVENT_NAME, getConsent, saveConsent } from '../../services/consentService';

interface CookieBannerProps {
  onOpenPrivacy: (tab: 'notice' | 'preferences') => void;
}

export const CookieBanner: React.FC<CookieBannerProps> = ({ onOpenPrivacy }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (getConsent() !== null) return;

    const timer = window.setTimeout(() => {
      if (getConsent() === null) {
        setVisible(true);
      }
    }, 2000);

    const onConsentChange = () => {
      if (getConsent() !== null) {
        setVisible(false);
      }
    };

    window.addEventListener(CONSENT_EVENT_NAME, onConsentChange);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener(CONSENT_EVENT_NAME, onConsentChange);
    };
  }, []);

  const handleChoice = (analytics: boolean) => {
    saveConsent(analytics, analytics ? 'accepted' : 'declined');
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          role="dialog"
          aria-live="polite"
          aria-label="DPDP Act 2023 Cookie and Privacy Consent Notice"
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.96 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-24 right-4 left-4 sm:left-auto sm:w-[360px] lg:bottom-5 lg:right-5 z-50 rounded-2xl glass-dark-strong p-4 text-[#F8FAFC]"
        >
          <div className="flex items-start gap-3">
            <span className="w-8 h-8 rounded-xl bg-[#2563EB]/20 border border-[#3B82F6]/35 text-[#60A5FA] flex items-center justify-center shrink-0 mt-0.5">
              <Cookie className="w-4 h-4" />
            </span>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-sm font-semibold text-white">
                  Privacy &amp; Cookie Consent
                </h2>
                <button
                  type="button"
                  onClick={() => handleChoice(false)}
                  aria-label="Close and reject optional cookies"
                  className="text-[#9AA4B8] hover:text-white transition-colors p-0.5 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
              <p className="text-[11.5px] leading-relaxed text-[#CBD5E1] mt-1">
                In line with India&rsquo;s <strong className="text-white">DPDP Act, 2023</strong>,
                we ask your consent before using optional analytics (IP address, device &amp; page
                activity) to improve this website. You can withdraw anytime. Read our{' '}
                <button
                  type="button"
                  onClick={() => onOpenPrivacy('notice')}
                  className="text-[#60A5FA] hover:underline font-medium cursor-pointer"
                >
                  Privacy Notice
                </button>
                .
              </p>

              <div className="flex items-center gap-2 mt-3">
                <button
                  type="button"
                  onClick={() => handleChoice(true)}
                  className="flex-1 px-3 py-2 rounded-full bg-[#2563EB] hover:bg-[#3B82F6] text-white text-xs font-medium transition-colors cursor-pointer"
                >
                  Accept All
                </button>
                <button
                  type="button"
                  onClick={() => handleChoice(false)}
                  className="flex-1 px-3 py-2 rounded-full bg-white/10 hover:bg-white/16 border border-white/20 text-white text-xs font-medium transition-colors cursor-pointer"
                >
                  Reject Optional
                </button>
              </div>

              <button
                type="button"
                onClick={() => onOpenPrivacy('preferences')}
                className="mt-2.5 inline-flex items-center gap-1.5 text-[11px] text-[#94A3B8] hover:text-white transition-colors cursor-pointer"
              >
                <Settings2 className="w-3 h-3" />
                Manage Preferences
              </button>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
};
