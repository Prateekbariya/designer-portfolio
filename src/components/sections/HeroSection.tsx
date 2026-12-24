import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, ArrowDown } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import { MockupPlate } from '../ui/MockupPlate';
import { MagneticButton } from '../ui/MagneticButton';

const heroPreviewItems = [
  {
    code: 'PH-01',
    title: 'CardioGuard RX Line',
    subtitle: 'Pharmaceutical Packaging',
    variant: 'carton-box' as const,
    discipline: 'pharmaceutical' as const,
    href: '#pharmaceutical',
  },
  {
    code: 'CS-03',
    title: 'Aura Serum 10%',
    subtitle: 'Luxury Skincare Label',
    variant: 'dropper-bottle' as const,
    discipline: 'cosmetics' as const,
    href: '#cosmetics',
  },
  {
    code: 'NT-02',
    title: 'PeakForm Whey',
    subtitle: 'Nutraceutical Tub',
    variant: 'protein-tub' as const,
    discipline: 'nutraceutical' as const,
    href: '#nutraceutical',
  },
  {
    code: 'SM-02',
    title: '5-Slide Carousel',
    subtitle: 'Social Media Creative',
    variant: 'ig-carousel' as const,
    discipline: 'social-media' as const,
    href: '#social-media',
  },
];

export const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  // Scroll-linked parallax transforms
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const colLeftY = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const colRightY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 44]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.25]);

  // Ambient cursor spotlight inside hero
  const rawX = useMotionValue(50);
  const rawY = useMotionValue(40);
  const spotX = useSpring(rawX, { stiffness: 120, damping: 24 });
  const spotY = useSpring(rawY, { stiffness: 120, damping: 24 });
  const spotlightBg = useTransform(
    [spotX, spotY],
    ([x, y]) =>
      `radial-gradient(640px circle at ${x}% ${y}%, rgba(37, 99, 235, 0.16), transparent 60%)`
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    rawX.set(((e.clientX - rect.left) / rect.width) * 100);
    rawY.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      onMouseMove={handleMouseMove}
      className="relative min-h-screen bg-[#0F1115] text-[#F7F7F5] surface-grain flex items-center pt-28 pb-20 overflow-hidden"
    >
      {/* Dynamic cursor spotlight */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: spotlightBg }}
      />

      {/* Futuristic ambient orb */}
      <div
        className="absolute -top-32 right-0 w-[560px] h-[560px] rounded-full bg-[#2563EB]/12 blur-[130px] pointer-events-none"
        aria-hidden="true"
      />

      {/* Subtle architectural corner reticle marks */}
      <span
        aria-hidden="true"
        className="hidden lg:block absolute top-24 left-8 w-5 h-5 border-t border-l border-[#3B82F6]/40 pointer-events-none"
      />
      <span
        aria-hidden="true"
        className="hidden lg:block absolute bottom-10 right-8 w-5 h-5 border-b border-r border-[#3B82F6]/40 pointer-events-none"
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Copy Column with scroll fade/drift */}
          <motion.div
            style={{ y: copyY, opacity: copyOpacity }}
            className="lg:col-span-6 space-y-7"
          >
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full border border-[#262A34] bg-[#161920]/90 backdrop-blur-sm"
            >
              <span className="w-2 h-2 rounded-full bg-[#3B82F6] shadow-[0_0_8px_#3B82F6] animate-pulse" />
              <span className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[#A3A8B4]">
                {siteConfig.designerName} · {siteConfig.professionalTitle}
              </span>
            </motion.div>

            <div className="overflow-hidden py-1">
              <motion.h1
                initial={{ y: '108%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, delay: 1.05, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-4xl sm:text-5xl xl:text-[64px] font-semibold tracking-[-0.035em] leading-[1.04] text-white"
              >
                {siteConfig.heroHeadline.replace('Stand Out.', '')}
                <span className="font-serif-editorial italic font-normal text-[#3B82F6]">
                  Stand Out.
                </span>
              </motion.h1>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="text-base sm:text-lg text-[#C4C9D4] leading-relaxed max-w-xl"
            >
              {siteConfig.heroSubtext}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="text-sm text-[#8B92A2] leading-relaxed max-w-lg"
            >
              {siteConfig.heroIntro}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.25, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <MagneticButton>
                <a
                  href="#portfolio"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-medium transition-colors shadow-lg shadow-[#2563EB]/25"
                >
                  View My Work
                  <ArrowDownRight className="w-4 h-4" />
                </a>
              </MagneticButton>
              <MagneticButton>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#343A47] bg-[#161920] hover:bg-white hover:text-[#111318] text-white text-sm font-medium transition-colors"
                >
                  Let&apos;s Work Together
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </MagneticButton>
            </motion.div>

            {/* Discipline micro-strip + scroll cue */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.42 }}
              className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[#262A34]"
            >
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[#7D8494]">
                <span>Pharma</span>
                <span>Nutra</span>
                <span>Cosmetics</span>
                <span>Social Media</span>
                <span>Branding</span>
              </div>
              <a
                href="#about"
                className="inline-flex items-center gap-1.5 font-mono-meta text-[10px] uppercase tracking-[0.16em] text-[#3B82F6] hover:text-white transition-colors"
              >
                Scroll
                <motion.span
                  animate={{ y: [0, 4, 0] }}
                  transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </motion.span>
              </a>
            </motion.div>
          </motion.div>

          {/* Right Preview Showcase Grid with Opposing Scroll Parallax */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <motion.div style={{ y: colLeftY }} className="space-y-4">
              {[heroPreviewItems[0], heroPreviewItems[2]].map((item, idx) => (
                <motion.a
                  key={item.code}
                  href={item.href}
                  initial={{ opacity: 0, y: 26 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.7,
                    delay: 0.18 + idx * 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group block rounded-2xl overflow-hidden border border-[#262A34] bg-[#161920] hover:border-[#3B82F6]/60 transition-colors shadow-xl"
                >
                  <div className="aspect-[4/3]">
                    <MockupPlate
                      code={item.code}
                      title={item.title}
                      subtitle={item.subtitle}
                      variant={item.variant}
                      discipline={item.discipline}
                      compact
                    />
                  </div>
                  <div className="flex items-center justify-between px-3.5 py-2.5 bg-[#161920] border-t border-[#262A34]">
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-white truncate">{item.title}</p>
                      <p className="font-mono-meta text-[9px] text-[#7D8494] truncate">
                        {item.subtitle}
                      </p>
                    </div>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#3B82F6] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </motion.a>
              ))}
            </motion.div>

            <motion.div style={{ y: colRightY }} className="space-y-4 pt-6 sm:pt-10">
              {[heroPreviewItems[1], heroPreviewItems[3]].map((item, idx) => (
                <motion.a
                  key={item.code}
                  href={item.href}
                  initial={{ opacity: 0, y: 26 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.7,
                    delay: 0.26 + idx * 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group block rounded-2xl overflow-hidden border border-[#262A34] bg-[#161920] hover:border-[#3B82F6]/60 transition-colors shadow-xl"
                >
                  <div className="aspect-[4/3]">
                    <MockupPlate
                      code={item.code}
                      title={item.title}
                      subtitle={item.subtitle}
                      variant={item.variant}
                      discipline={item.discipline}
                      compact
                    />
                  </div>
                  <div className="flex items-center justify-between px-3.5 py-2.5 bg-[#161920] border-t border-[#262A34]">
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-white truncate">{item.title}</p>
                      <p className="font-mono-meta text-[9px] text-[#7D8494] truncate">
                        {item.subtitle}
                      </p>
                    </div>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#3B82F6] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </motion.a>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
