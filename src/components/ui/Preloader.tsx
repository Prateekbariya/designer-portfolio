import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { siteConfig } from '../../data/siteConfig';

export const Preloader: React.FC = () => {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setVisible(false);
      return;
    }

    const duration = 950;
    const start = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(elapsed / duration, 1);
      // Smooth ease-out progress curve
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setVisible(false), 180);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.78, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] bg-[#0B0D11] text-[#F7F7F5] flex flex-col justify-between p-6 sm:p-10 lg:p-14"
        >
          {/* Top bar */}
          <div className="flex items-center justify-between font-mono-meta text-[11px] uppercase tracking-[0.16em] text-[#7D8494]">
            <span className="flex items-center gap-2 text-white">
              <span className="w-2 h-2 rounded-full bg-[#3B82F6] shadow-[0_0_8px_#3B82F6]" />
              {siteConfig.studioWordmark}
            </span>
            <span>Portfolio Experience</span>
          </div>

          {/* Center kinetic wordmark */}
          <div className="overflow-hidden text-center">
            <motion.p
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.03em]"
            >
              Packaging{' '}
              <span className="font-serif-editorial italic font-normal text-[#3B82F6]">
                &amp; Visual
              </span>{' '}
              Identity
            </motion.p>
          </div>

          {/* Bottom counter & progress line */}
          <div className="space-y-3">
            <div className="flex items-end justify-between">
              <span className="font-mono-meta text-[10px] uppercase tracking-[0.18em] text-[#7D8494]">
                Loading Showcase
              </span>
              <span className="font-display text-4xl sm:text-6xl font-semibold tabular-nums tracking-[-0.04em] text-white">
                {String(progress).padStart(3, '0')}
                <span className="text-[#3B82F6] text-2xl sm:text-3xl">%</span>
              </span>
            </div>
            <div className="h-[2px] w-full bg-[#262A34] overflow-hidden rounded-full">
              <div
                className="h-full bg-gradient-to-r from-[#2563EB] to-[#60A5FA] transition-[width] duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
