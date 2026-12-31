import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import { CONSENT_EVENT_NAME, getConsent } from '../../services/consentService';
import { trackEvent } from '../../services/analyticsService';

export const FloatingQuickActions: React.FC = () => {
  const [consentDecided, setConsentDecided] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    setConsentDecided(getConsent() !== null);

    const onConsentChange = () => {
      setConsentDecided(getConsent() !== null);
    };

    const onScroll = () => {
      setShowScrollTop(window.scrollY > 520);
    };

    onScroll();
    window.addEventListener(CONSENT_EVENT_NAME, onConsentChange);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener(CONSENT_EVENT_NAME, onConsentChange);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const whatsappUrl = siteConfig.contact.whatsappDigits
    ? `https://wa.me/${siteConfig.contact.whatsappDigits}?text=${encodeURIComponent(
        'Hi Pratik, I visited your website and would like to discuss a packaging / design project.'
      )}`
    : null;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {consentDecided && (
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.9 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-24 right-4 lg:bottom-5 lg:right-5 z-40 flex flex-col items-end gap-2.5"
        >
          <AnimatePresence>
            {showScrollTop && (
              <motion.button
                type="button"
                onClick={scrollToTop}
                aria-label="Back to top"
                title="Back to top"
                initial={{ opacity: 0, scale: 0.85, y: 6 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.85, y: 6 }}
                transition={{ duration: 0.2 }}
                className="w-10 h-10 rounded-full glass-dark-strong hover:border-[#38BDF8] hover:text-[#38BDF8] text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowUp className="w-4 h-4" />
              </motion.button>
            )}
          </AnimatePresence>

          {whatsappUrl && (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_click', 'Floating Quick Chat')}
              aria-label="Chat on WhatsApp"
              className="group inline-flex items-center gap-2 pl-3 pr-3 sm:pr-4 h-11 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-semibold shadow-[0_10px_28px_-6px_rgba(22,163,74,0.65)] transition-all hover:-translate-y-0.5"
            >
              <MessageCircle className="w-4.5 h-4.5 shrink-0" />
              <span className="hidden sm:inline whitespace-nowrap">Chat on WhatsApp</span>
            </a>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
