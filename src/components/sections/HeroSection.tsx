import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import { MagneticButton } from '../ui/MagneticButton';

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
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 44]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 36]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.2]);

  return (
    <section
      ref={sectionRef}
      id="home"
      style={{ fontFamily: "'Poppins', sans-serif" }}
      className="relative w-full min-h-[100svh] bg-[#07090E] text-white flex flex-col justify-between overflow-hidden pt-24 pb-8 px-6 md:px-12 lg:px-20"
    >
      {/* Clean Desk Background Photo with Subtle Scroll Parallax */}
      <motion.div
        style={{ scale: bgScale, y: bgY }}
        className="absolute inset-0 will-change-transform"
      >
        <img
          src="/hero-bg.jpg"
          alt="Creative Designer Dark Desk Setup"
          className="w-full h-full object-cover object-center select-none"
        />
      </motion.div>

      {/* Soft Left Readability Vignette + Bottom Seamless Fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#07090E]/80 via-[#07090E]/35 to-transparent z-[1]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#07090E] to-transparent z-[1]"
      />

      {/* Spacer for clean vertical balance below floating Navbar */}
      <div className="h-6 sm:h-10" aria-hidden="true" />

      {/* Open Poppins Typography Overlay */}
      <motion.div
        style={{ y: copyY, opacity: copyOpacity }}
        className="relative z-10 max-w-[1440px] mx-auto w-full my-auto"
      >
        <div className="max-w-xl">
          <div className="overflow-hidden">
            <motion.p
              initial={{ y: '110%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.72, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="text-3xl sm:text-5xl lg:text-[52px] font-medium tracking-[0.06em] text-white leading-none"
            >
              BARIYA
            </motion.p>
          </div>

          <div className="overflow-hidden mt-0.5 sm:mt-1">
            <motion.h1
              initial={{ y: '110%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.85, delay: 1.0, ease: [0.22, 1, 0.36, 1] }}
              className="text-6xl sm:text-8xl lg:text-[116px] font-extrabold tracking-[-0.02em] leading-[0.94] text-[#00A8E8] drop-shadow-[0_4px_30px_rgba(0,168,232,0.3)]"
            >
              PRATIK
            </motion.h1>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 1.15 }}
            className="mt-3 text-sm sm:text-xl lg:text-[22px] font-light text-white/95 tracking-[0.3em] uppercase"
          >
            Graphic Designer
          </motion.p>

          {/* Clean Outlined Pill Buttons: Resume & Portfolio */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 1.28 }}
            className="flex flex-wrap items-center gap-4 mt-7"
          >
            <MagneticButton>
              <a
                href="#about"
                className="inline-flex items-center justify-center px-7 py-2.5 rounded-full border border-white/85 text-white hover:bg-white hover:text-[#07090E] text-sm sm:text-base font-medium transition-colors"
              >
                Resume
              </a>
            </MagneticButton>
            <MagneticButton>
              <a
                href="#portfolio"
                className="inline-flex items-center justify-center px-7 py-2.5 rounded-full border border-white/85 text-white hover:bg-[#00A8E8] hover:border-[#00A8E8] text-sm sm:text-base font-medium transition-colors"
              >
                Portfolio
              </a>
            </MagneticButton>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom Social Icons + Minimal Scroll Cue */}
      <div className="relative z-10 max-w-[1440px] mx-auto w-full flex flex-wrap items-center justify-between gap-4 pt-6">
        <div className="flex items-center gap-3">
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              title={social.label}
              className="w-9 h-9 rounded-full border border-white/25 bg-black/25 backdrop-blur-sm flex items-center justify-center text-xs font-semibold text-white/90 hover:text-white hover:border-[#00A8E8] hover:bg-[#00A8E8]/20 transition-all"
            >
              {social.short}
            </a>
          ))}
        </div>

        <a
          href="#about"
          className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-white/80 hover:text-[#00A8E8] transition-colors"
        >
          <span>Scroll</span>
          <motion.span
            animate={{ y: [0, 4, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
          >
            <ArrowDown className="w-3.5 h-3.5" />
          </motion.span>
        </a>
      </div>
    </section>
  );
};
