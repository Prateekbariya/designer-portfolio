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

    const duration = 1550;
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
        setTimeout(() => setVisible(false), 320);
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
          exit={{ y: '-100%', opacity: 0.96 }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] bg-[#07090E] text-[#F8FAFC] flex flex-col items-center justify-center p-6 overflow-hidden"
        >
          {/* Animated Ambient Radial Glow */}
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: [0.9, 1.12, 1], opacity: [0.25, 0.55, 0.35] }}
            transition={{ duration: 1.8, ease: 'easeInOut', repeat: Infinity, repeatType: 'reverse' }}
            className="absolute w-72 h-72 sm:w-[440px] sm:h-[440px] rounded-full bg-[#2D9BE0]/25 blur-[110px] pointer-events-none"
          />

          {/* Cinematic Orbital Ring + 3D Logo Reveal */}
          <div className="relative z-10 flex items-center justify-center" style={{ perspective: '900px' }}>
            {/* Outer rotating dashed ring */}
            <motion.div
              initial={{ opacity: 0, scale: 0.7, rotate: -90 }}
              animate={{ opacity: 0.45, scale: 1, rotate: 270 }}
              transition={{ duration: 2.2, ease: 'linear', repeat: Infinity }}
              className="absolute w-56 h-56 sm:w-72 sm:h-72 rounded-full border border-dashed border-[#38BDF8]/50 pointer-events-none"
            />

            {/* Inner glowing arc ring */}
            <motion.div
              initial={{ opacity: 0, scale: 0.55, rotate: 0 }}
              animate={{ opacity: 1, scale: 1, rotate: 360 }}
              transition={{
                opacity: { duration: 0.5 },
                scale: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
                rotate: { duration: 2.8, ease: 'linear', repeat: Infinity },
              }}
              className="absolute w-48 h-48 sm:w-64 sm:h-64 rounded-full border-2 border-transparent border-t-[#38BDF8] border-r-[#2563EB]/70 shadow-[0_0_24px_rgba(56,189,248,0.28)] pointer-events-none"
            />

            {/* Official MCD Logo with 3D blur-to-sharp entrance */}
            <motion.div
              initial={{ opacity: 0, scale: 0.68, rotateX: -22, y: 18, filter: 'blur(10px)' }}
              animate={{ opacity: 1, scale: 1, rotateX: 0, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex flex-col items-center justify-center p-4"
            >
              <motion.img
                src="/mcd-logo.png"
                alt="Master Creative Designer — We design your dreams"
                animate={{ scale: [1, 1.04, 1] }}
                transition={{ duration: 2, ease: 'easeInOut', repeat: Infinity }}
                className="w-40 sm:w-52 md:w-60 h-auto object-contain drop-shadow-[0_0_32px_rgba(56,189,248,0.48)] select-none"
              />
            </motion.div>
          </div>

          {/* Animated Tagline Reveal */}
          <motion.p
            initial={{ opacity: 0, y: 10, letterSpacing: '0.32em' }}
            animate={{ opacity: 0.85, y: 0, letterSpacing: '0.2em' }}
            transition={{ duration: 0.75, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 mt-8 font-mono-meta text-[11px] sm:text-xs uppercase text-[#38BDF8]"
          >
            We Design Your Dreams
          </motion.p>

          {/* Bottom Progress Rail & Counter */}
          <div className="relative z-10 w-full max-w-xs mt-7 space-y-2.5">
            <div className="flex items-center justify-between font-mono-meta text-[11px] tracking-[0.16em] text-[#94A3B8]">
              <span className="uppercase">Loading Portfolio</span>
              <span className="text-white tabular-nums font-medium">
                {String(progress).padStart(3, '0')}%
              </span>
            </div>
            <div className="h-[2px] w-full bg-white/10 overflow-hidden rounded-full">
              <div
                className="h-full bg-gradient-to-r from-[#2D9BE0] via-[#38BDF8] to-[#60A5FA] shadow-[0_0_14px_rgba(56,189,248,0.9)] transition-[width] duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
