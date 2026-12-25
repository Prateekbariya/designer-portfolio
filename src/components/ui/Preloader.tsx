import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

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

    const duration = 1250;
    const start = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setVisible(false), 260);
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
          className="fixed inset-0 z-[100] bg-[#07090E] text-[#F8FAFC] flex flex-col items-center justify-center p-6 overflow-hidden"
        >
          {/* Ambient sky-blue glow behind the MCD logo */}
          <div
            className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-[#2D9BE0]/20 blur-[100px] pointer-events-none"
            aria-hidden="true"
          />

          {/* Official Master Creative Designer Logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.86, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex flex-col items-center gap-6"
          >
            <img
              src="/mcd-logo.png"
              alt="Master Creative Designer — We design your dreams"
              className="w-44 sm:w-56 md:w-64 h-auto object-contain drop-shadow-[0_0_28px_rgba(45,155,224,0.35)]"
            />
          </motion.div>

          {/* Bottom Progress Rail & Counter */}
          <div className="relative z-10 w-full max-w-xs mt-10 space-y-2.5">
            <div className="flex items-center justify-between font-mono-meta text-[11px] tracking-[0.16em] text-[#94A3B8]">
              <span className="uppercase">Loading Portfolio</span>
              <span className="text-white tabular-nums font-medium">
                {String(progress).padStart(3, '0')}%
              </span>
            </div>
            <div className="h-[2px] w-full bg-white/10 overflow-hidden rounded-full">
              <div
                className="h-full bg-gradient-to-r from-[#2D9BE0] via-[#38BDF8] to-[#60A5FA] shadow-[0_0_12px_rgba(56,189,248,0.8)] transition-[width] duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
