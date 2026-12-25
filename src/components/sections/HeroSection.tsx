import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, ArrowDown, Phone, FileText, Layers } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import { MagneticButton } from '../ui/MagneticButton';
import { ThreeHeroScene } from '../ui/ThreeHeroScene';
import { BrandLogo } from '../ui/BrandLogo';

const socialLinks = [
  { label: 'Behance', short: 'Bē', href: siteConfig.contact.socialLinks.behance },
  { label: 'Facebook', short: 'f', href: siteConfig.contact.socialLinks.facebook },
  { label: 'Instagram', short: 'IG', href: siteConfig.contact.socialLinks.instagram },
  {
    label: 'WhatsApp',
    short: 'WA',
    href: `https://wa.me/${siteConfig.contact.whatsappDigits}`,
  },
];

export const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 52]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0.2]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-screen mesh-dark text-[#F8FAFC] flex flex-col justify-between pt-24 pb-8 px-5 md:px-10 lg:px-16 overflow-hidden"
    >
      {/* Real Interactive 3D WebGL Sculpture on the Right */}
      <ThreeHeroScene />

      {/* Moody Cinematic Vignette for Razor-Sharp Left Typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#07090E]/92 via-[#07090E]/55 to-transparent z-[1]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#07090E] to-transparent z-[1]"
      />

      {/* Top Subtle Info Strip */}
      <div className="relative z-10 max-w-[1440px] mx-auto w-full flex items-center justify-between pt-2">
        <span className="hidden sm:inline-flex items-center gap-2 font-mono-meta text-[10px] uppercase tracking-[0.18em] text-[#94A3B8]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8] shadow-[0_0_8px_#38BDF8] animate-pulse" />
          Master Creative Designer · Vadodara
        </span>

        <a
          href={`tel:${siteConfig.contact.phonePlaceholder.replace(/\s+/g, '')}`}
          className="ml-auto inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-pill text-xs font-mono-meta text-white hover:border-[#38BDF8] transition-colors"
        >
          <Phone className="w-3.5 h-3.5 text-[#38BDF8]" />
          <span>{siteConfig.contact.phonePlaceholder}</span>
        </a>
      </div>

      {/* Main Stacked Iconic Hero Nameplate */}
      <motion.div
        style={{ y: copyY, opacity: copyOpacity }}
        className="relative z-10 max-w-[1440px] mx-auto w-full my-auto py-8"
      >
        <div className="max-w-2xl space-y-5">
          {/* Compact MCD Brand Mark */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.85 }}
          >
            <BrandLogo compact showTagline />
          </motion.div>

          {/* Stacked BARIYA / PRATIK */}
          <div className="pt-2">
            <div className="overflow-hidden">
              <motion.p
                initial={{ y: '110%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.78, delay: 0.95, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-3xl sm:text-5xl lg:text-[54px] font-medium tracking-[0.06em] text-white/95 leading-none"
              >
                BARIYA
              </motion.p>
            </div>
            <div className="overflow-hidden -mt-1 sm:-mt-2">
              <motion.h1
                initial={{ y: '110%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.88, delay: 1.04, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-6xl sm:text-8xl lg:text-[118px] font-bold tracking-[-0.03em] leading-[0.95] text-transparent bg-clip-text bg-gradient-to-r from-[#2D9BE0] via-[#38BDF8] to-[#60A5FA] drop-shadow-[0_0_40px_rgba(56,189,248,0.28)]"
              >
                PRATIK
              </motion.h1>
            </div>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 1.18 }}
              className="mt-3 text-sm sm:text-lg lg:text-xl font-light text-[#E2E8F0] tracking-[0.34em] uppercase"
            >
              Graphic Designer
            </motion.p>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 1.24 }}
            className="text-sm sm:text-base text-[#94A3B8] max-w-lg leading-relaxed"
          >
            Pharmaceutical, Nutraceutical &amp; Cosmetic Packaging · Brand Identity · Social Media
            Creative Specialist.
          </motion.p>

          {/* Iconic Dual Pill CTAs: Resume & Portfolio */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 1.32 }}
            className="flex flex-wrap items-center gap-3.5 pt-2"
          >
            <MagneticButton>
              <a
                href="#about"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full glass-pill hover:bg-white hover:text-[#07090E] text-white text-sm font-medium transition-all"
              >
                <FileText className="w-4 h-4 text-[#38BDF8]" />
                Resume
              </a>
            </MagneticButton>
            <MagneticButton>
              <a
                href="#portfolio"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-gradient-to-r from-[#2D9BE0] to-[#38BDF8] hover:from-[#2563EB] hover:to-[#2D9BE0] text-white text-sm font-semibold transition-all shadow-[0_0_28px_rgba(56,189,248,0.42)]"
              >
                <Layers className="w-4 h-4" />
                Portfolio
              </a>
            </MagneticButton>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom Social Strip + Scroll Hint */}
      <div className="relative z-10 max-w-[1440px] mx-auto w-full flex flex-wrap items-center justify-between gap-4 pt-4">
        <div className="flex items-center gap-2.5">
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              title={social.label}
              className="w-9 h-9 rounded-full glass-pill flex items-center justify-center font-display text-xs font-semibold text-[#E2E8F0] hover:text-white hover:border-[#38BDF8] hover:-translate-y-0.5 transition-all"
            >
              {social.short}
            </a>
          ))}
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-1 ml-2 font-mono-meta text-[11px] text-[#94A3B8] hover:text-[#38BDF8] transition-colors"
          >
            Let&apos;s Talk
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <a
          href="#about"
          className="inline-flex items-center gap-2 font-mono-meta text-[10px] uppercase tracking-[0.18em] text-[#38BDF8] hover:text-white transition-colors"
        >
          <span>Scroll to Explore</span>
          <motion.span
            animate={{ y: [0, 4, 0] }}
            transition={{ repeat: Infinity, duration: 1.7, ease: 'easeInOut' }}
            className="w-6 h-6 rounded-full glass-pill flex items-center justify-center"
          >
            <ArrowDown className="w-3 h-3" />
          </motion.span>
        </a>
      </div>
    </section>
  );
};
