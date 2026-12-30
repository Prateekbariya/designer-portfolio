import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Cookie, X } from 'lucide-react';

const STORAGE_KEY = 'mcd_cookie_consent';

export const CookieBanner: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const existing = window.localStorage.getItem(STORAGE_KEY);
      if (existing) return;
    } catch {
      return;
    }

    const timer = window.setTimeout(() => setVisible(true), 2000);
    return () => window.clearTimeout(timer);
  }, []);

  const handleChoice = (value: 'accepted' | 'declined') => {
    try {
      window.localStorage.setItem(STORAGE_KEY, value);
    } catch {
      // Ignore storage errors (e.g. private browsing restrictions)
    }
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          role="dialog"
          aria-live="polite"
          aria-label="Cookie consent notice"
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.96 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-24 right-4 left-4 sm:left-auto sm:w-[330px] lg:bottom-5 lg:right-5 z-50 rounded-2xl glass-dark-strong p-4 text-[#F8FAFC]"
        >
          <div className="flex items-start gap-3">
            <span className="w-8 h-8 rounded-xl bg-[#2563EB]/20 border border-[#3B82F6]/35 text-[#60A5FA] flex items-center justify-center shrink-0 mt-0.5">
              <Cookie className="w-4 h-4" />
            </span>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-sm font-semibold text-white">
                  Cookies &amp; Privacy
                </h2>
                <button
                  type="button"
                  onClick={() => handleChoice('declined')}
                  aria-label="Close cookie notice"
                  className="text-[#9AA4B8] hover:text-white transition-colors p-0.5 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
              <p className="text-xs leading-relaxed text-[#CBD5E1] mt-1">
                We use cookies and basic analytics to improve your browsing experience on this site.
              </p>

              <div className="flex items-center gap-2 mt-3">
                <button
                  type="button"
                  onClick={() => handleChoice('accepted')}
                  className="flex-1 px-3.5 py-2 rounded-full bg-[#2563EB] hover:bg-[#3B82F6] text-white text-xs font-medium transition-colors cursor-pointer"
                >
                  Accept
                </button>
                <button
                  type="button"
                  onClick={() => handleChoice('declined')}
                  className="px-3.5 py-2 rounded-full bg-white/8 hover:bg-white/14 border border-white/12 text-[#E2E8F0] text-xs font-medium transition-colors cursor-pointer"
                >
                  Decline
                </button>
              </div>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
};
