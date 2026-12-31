import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ExternalLink, Lock, Unlock, X } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';

export interface SocialTarget {
  platform: 'YouTube' | 'Instagram' | 'Facebook' | 'Behance';
  url: string;
}

export const SOCIAL_GATE_STORAGE_KEY = 'mcd_social_gate_done';

const YOUTUBE_SUBSCRIBE_URL =
  'https://www.youtube.com/@mastercreativedesigner?sub_confirmation=1';
const INSTAGRAM_URL = siteConfig.contact.socialLinks.instagram;

export function isSocialGateCompleted(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(SOCIAL_GATE_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

interface SocialGateModalProps {
  target: SocialTarget | null;
  onClose: () => void;
}

export const SocialGateModal: React.FC<SocialGateModalProps> = ({ target, onClose }) => {
  const [ytClicked, setYtClicked] = useState(false);
  const [igClicked, setIgClicked] = useState(false);

  useEffect(() => {
    if (!target) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [target, onClose]);

  const unlocked = ytClicked && igClicked;
  const completedCount = (ytClicked ? 1 : 0) + (igClicked ? 1 : 0);

  const handleOpenStep = (platform: 'yt' | 'ig', url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
    if (platform === 'yt') setYtClicked(true);
    if (platform === 'ig') setIgClicked(true);
  };

  const openTargetAndClose = () => {
    if (!target) return;
    try {
      window.localStorage.setItem(SOCIAL_GATE_STORAGE_KEY, 'true');
    } catch {
      // Ignore storage errors
    }
    const finalUrl = target.platform === 'YouTube' ? YOUTUBE_SUBSCRIBE_URL : target.url;
    window.open(finalUrl, '_blank', 'noopener,noreferrer');
    onClose();
  };

  const handleContinue = () => {
    if (!unlocked) return;
    openTargetAndClose();
  };

  return (
    <AnimatePresence>
      {target && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Subscribe and Follow to Unlock Social Link"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[85] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl bg-[#0D111A] border border-white/15 p-6 text-[#F8FAFC] shadow-2xl space-y-5"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="inline-flex items-center gap-1.5 text-[10px] font-mono-meta uppercase tracking-[0.16em] text-[#60A5FA] bg-[#2563EB]/15 border border-[#3B82F6]/30 px-2.5 py-1 rounded-full">
                  {unlocked ? <Unlock className="w-3 h-3" /> : <Lock className="w-3 h-3" />}
                  {completedCount} / 2 Completed
                </span>
                <h2 className="font-display text-xl font-semibold text-white mt-3">
                  Support &amp; Unlock {target.platform}
                </h2>
                <p className="text-xs text-[#94A3B8] mt-1 leading-relaxed">
                  First subscribe to our YouTube channel and follow us on Instagram to unlock{' '}
                  <strong className="text-white">{target.platform}</strong> and see more creative
                  work.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/12 text-[#94A3B8] hover:text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Progress Bar */}
            <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#2563EB] to-[#38BDF8] transition-all duration-300"
                style={{ width: `${(completedCount / 2) * 100}%` }}
              />
            </div>

            {/* Steps */}
            <div className="space-y-3">
              <button
                type="button"
                onClick={() => handleOpenStep('yt', YOUTUBE_SUBSCRIBE_URL)}
                className={`w-full px-4 py-3.5 rounded-2xl border flex items-center justify-between gap-3 transition-all cursor-pointer ${
                  ytClicked
                    ? 'bg-emerald-500/12 border-emerald-500/40 text-emerald-200'
                    : 'bg-[#EF4444]/12 hover:bg-[#EF4444]/20 border-[#EF4444]/35 text-white'
                }`}
              >
                <span className="flex items-center gap-3 text-sm font-medium">
                  <span
                    className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                      ytClicked ? 'bg-emerald-500 text-white' : 'bg-[#EF4444] text-white'
                    }`}
                  >
                    {ytClicked ? (
                      <Check className="w-4 h-4" />
                    ) : (
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.51A3.02 3.02 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3.02 3.02 0 0 0 2.12 2.14c1.88.51 9.38.51 9.38.51s7.5 0 9.38-.51a3.02 3.02 0 0 0 2.12-2.14A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8ZM9.6 15.6V8.4L15.8 12l-6.2 3.6Z" />
                      </svg>
                    )}
                  </span>
                  <span className="text-left">
                    <span className="block">
                      {ytClicked ? 'YouTube Step Done' : '1. Subscribe on YouTube'}
                    </span>
                    <span className="block text-[11px] opacity-75">@mastercreativedesigner</span>
                  </span>
                </span>
                <ExternalLink className="w-4 h-4 opacity-70 shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => handleOpenStep('ig', INSTAGRAM_URL)}
                className={`w-full px-4 py-3.5 rounded-2xl border flex items-center justify-between gap-3 transition-all cursor-pointer ${
                  igClicked
                    ? 'bg-emerald-500/12 border-emerald-500/40 text-emerald-200'
                    : 'bg-pink-500/12 hover:bg-pink-500/20 border-pink-500/35 text-white'
                }`}
              >
                <span className="flex items-center gap-3 text-sm font-medium">
                  <span
                    className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                      igClicked
                        ? 'bg-emerald-500 text-white'
                        : 'bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white'
                    }`}
                  >
                    {igClicked ? (
                      <Check className="w-4 h-4" />
                    ) : (
                      <svg
                        className="w-4 h-4 fill-none stroke-current"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                      </svg>
                    )}
                  </span>
                  <span className="text-left">
                    <span className="block">
                      {igClicked ? 'Instagram Step Done' : '2. Follow on Instagram'}
                    </span>
                    <span className="block text-[11px] opacity-75">@master_creative_designer</span>
                  </span>
                </span>
                <ExternalLink className="w-4 h-4 opacity-70 shrink-0" />
              </button>
            </div>

            <div className="space-y-2.5">
              <button
                type="button"
                disabled={!unlocked}
                onClick={handleContinue}
                className={`w-full py-3 rounded-full text-sm font-medium inline-flex items-center justify-center gap-2 transition-all ${
                  unlocked
                    ? 'bg-[#2563EB] hover:bg-[#3B82F6] text-white shadow-[0_0_24px_rgba(37,99,235,0.45)] cursor-pointer'
                    : 'bg-white/10 text-[#94A3B8] cursor-not-allowed'
                }`}
              >
                {unlocked ? (
                  <>
                    <Unlock className="w-4 h-4" />
                    Continue to {target.platform}
                  </>
                ) : (
                  <>
                    <Lock className="w-4 h-4" />
                    Complete Both Steps to Continue
                  </>
                )}
              </button>

              {!unlocked && (
                <button
                  type="button"
                  onClick={openTargetAndClose}
                  className="w-full py-1.5 text-xs text-[#94A3B8] hover:text-white transition-colors cursor-pointer"
                >
                  Skip &amp; Continue to {target.platform} →
                </button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
