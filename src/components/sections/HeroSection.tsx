import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, ArrowDown, Sparkles, Box } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import { MagneticButton } from '../ui/MagneticButton';
import { ThreeHeroScene } from '../ui/ThreeHeroScene';

const quickDisciplines = [
  { code: '01', label: 'Pharmaceutical', href: '#pharmaceutical', note: 'Cartons · Labels' },
  { code: '02', label: 'Nutraceutical', href: '#nutraceutical', note: 'Tubs · Pouches' },
  { code: '03', label: 'Cosmetics', href: '#cosmetics', note: 'Serums · Perfume' },
  { code: '04', label: 'Social Media', href: '#social-media', note: 'Posts · Carousels' },
];

export const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0.18]);
  const floatCardsY = useTransform(scrollYProgress, [0, 1], [0, -64]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-screen mesh-dark text-[#F8FAFC] flex items-center pt-28 pb-24 lg:pb-20 overflow-hidden"
    >
      {/* Real Interactive 3D WebGL Sculpture */}
      <ThreeHeroScene />

      {/* Subtle gradient readability vignette on left for desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#07090E]/88 via-[#07090E]/42 to-transparent z-[1]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#07090E] to-transparent z-[1]"
      />

      {/* Futuristic corner reticle marks */}
      <span
        aria-hidden="true"
        className="hidden lg:block absolute top-24 left-8 w-5 h-5 border-t border-l border-[#38BDF8]/50 z-10 pointer-events-none"
      />
      <span
        aria-hidden="true"
        className="hidden lg:block absolute bottom-10 right-8 w-5 h-5 border-b border-r border-[#38BDF8]/50 z-10 pointer-events-none"
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Copy Column */}
          <motion.div
            style={{ y: copyY, opacity: copyOpacity }}
            className="lg:col-span-7 space-y-6 sm:space-y-7"
          >
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-3 px-4 py-2 rounded-full glass-pill"
            >
              <span className="w-2 h-2 rounded-full bg-[#38BDF8] shadow-[0_0_10px_#38BDF8] animate-pulse" />
              <span className="font-mono-meta text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#E2E8F0]">
                {siteConfig.professionalTitle}
              </span>
            </motion.div>

            <div className="overflow-hidden py-1">
              <motion.h1
                initial={{ y: '108%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, delay: 0.95, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-4xl sm:text-5xl xl:text-[68px] font-semibold tracking-[-0.035em] leading-[1.02] text-white"
              >
                {siteConfig.heroHeadline.replace('Stand Out.', '')}
                <span className="font-serif-editorial italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-[#60A5FA] via-[#38BDF8] to-[#93C5FD]">
                  Stand Out.
                </span>
              </motion.h1>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
              className="text-base sm:text-lg text-[#CBD5E1] leading-relaxed max-w-xl"
            >
              {siteConfig.heroSubtext}
            </motion.p>

            {/* Glass CTA Row */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-3.5 pt-1"
            >
              <MagneticButton>
                <a
                  href="#portfolio"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-[#2563EB] to-[#3B82F6] hover:from-[#1D4ED8] hover:to-[#2563EB] text-white text-sm font-medium transition-all shadow-[0_0_30px_rgba(37,99,235,0.45)]"
                >
                  View My Work
                  <ArrowDownRight className="w-4 h-4" />
                </a>
              </MagneticButton>
              <MagneticButton>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full glass-pill hover:bg-white hover:text-[#07090E] text-white text-sm font-medium transition-all"
                >
                  Let&apos;s Work Together
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </MagneticButton>
            </motion.div>

            {/* Floating Glass Discipline Selector */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 1.32 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4"
            >
              {quickDisciplines.map((item) => (
                <a
                  key={item.code}
                  href={item.href}
                  className="group p-3.5 rounded-2xl glass-dark hover:border-[#38BDF8]/60 transition-all hover:-translate-y-1"
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-mono-meta text-[10px] text-[#38BDF8]">{item.code}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#94A3B8] group-hover:text-white transition-colors" />
                  </div>
                  <p className="font-display text-sm font-semibold text-white">{item.label}</p>
                  <p className="font-mono-meta text-[9px] text-[#94A3B8] mt-0.5">{item.note}</p>
                </a>
              ))}
            </motion.div>

            {/* Scroll Cue */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.45 }}
              className="flex items-center gap-3 pt-2"
            >
              <a
                href="#about"
                className="inline-flex items-center gap-2 font-mono-meta text-[10px] uppercase tracking-[0.18em] text-[#38BDF8] hover:text-white transition-colors"
              >
                <motion.span
                  animate={{ y: [0, 5, 0] }}
                  transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
                  className="w-6 h-6 rounded-full glass-pill flex items-center justify-center"
                >
                  <ArrowDown className="w-3 h-3" />
                </motion.span>
                Scroll to morph 3D stage
              </a>
            </motion.div>
          </motion.div>

          {/* Right Open 3D Stage with Glass Telemetry Badges */}
          <motion.div
            style={{ y: floatCardsY }}
            className="hidden lg:flex lg:col-span-5 flex-col justify-between min-h-[460px] pointer-events-none select-none"
          >
            <div className="flex justify-end">
              <div className="glass-dark rounded-2xl px-4 py-3 animate-float-slow max-w-[230px]">
                <div className="flex items-center gap-2 text-[#38BDF8] mb-1">
                  <Box className="w-3.5 h-3.5" />
                  <span className="font-mono-meta text-[10px] uppercase tracking-[0.14em]">
                    Interactive 3D Stage
                  </span>
                </div>
                <p className="text-xs text-[#CBD5E1] leading-snug">
                  Move cursor &amp; scroll to rotate the sculptural studio core.
                </p>
              </div>
            </div>

            <div className="flex justify-start pl-4">
              <div className="glass-dark rounded-2xl px-4 py-3">
                <div className="flex items-center gap-2 text-[#60A5FA] mb-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span className="font-mono-meta text-[10px] uppercase tracking-[0.14em]">
                    53+ Portfolio Slots
                  </span>
                </div>
                <p className="font-display text-sm font-semibold text-white">
                  Pharma · Nutra · Beauty · Social
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
